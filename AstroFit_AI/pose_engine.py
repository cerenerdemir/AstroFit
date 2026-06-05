import cv2
import mediapipe as mp
import numpy as np
import threading
import asyncio
import json
import websockets

# MediaPipe utilities
mp_pose = mp.solutions.pose
mp_drawing = mp.solutions.drawing_utils

# Global variable to hold the latest pose data for frontend communication
latest_pose_data = {
    "is_balancing": False,
    "stability_score": 100,
    "deviation": 0.0,
    "status": "ANTIGRAVITY ALIGNMENT: OPTIMAL",
    "gravity_load": "Neutralized",
    "left_shoulder": [0.0, 0.0],
    "right_shoulder": [0.0, 0.0],
    "left_hip": [0.0, 0.0],
    "right_hip": [0.0, 0.0],
    "left_knee": [0.0, 0.0],
    "right_knee": [0.0, 0.0],
}

# WebSocket clients
connected_clients = set()

async def ws_handler(websocket):
    connected_clients.add(websocket)
    try:
        async for message in websocket:
            pass
    except websockets.exceptions.ConnectionClosed:
        pass
    finally:
        connected_clients.remove(websocket)

async def ws_broadcast_loop():
    while True:
        if connected_clients:
            message = json.dumps(latest_pose_data)
            clients = list(connected_clients)
            for ws in clients:
                try:
                    await ws.send(message)
                except Exception:
                    pass
        await asyncio.sleep(0.05) # 50ms broadcast rate

def start_websocket_server():
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    
    async def main_ws():
        async with websockets.serve(ws_handler, "localhost", 8765):
            await ws_broadcast_loop()
            
    loop.run_until_complete(main_ws())

def main():
    print("Welcome to AstroFit AI - Gravity Engine Simulator")
    print("WebSocket Server starting on ws://localhost:8765")
    
    # Start WebSocket server thread
    ws_thread = threading.Thread(target=start_websocket_server, daemon=True)
    ws_thread.start()
    
    print("Capturing Webcam... Press 'q' to exit.")
    cap = cv2.VideoCapture(0)
    
    # Setup Pose instance
    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break

            # Convert BGR real-time frame to RGB for MediaPipe
            image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            image.flags.writeable = False
          
            # Detection process
            results = pose.process(image)
        
            # Recolor back to BGR for OpenCV display
            image.flags.writeable = True
            image = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)
            
            h, w, c = image.shape
            
            try:
                landmarks = results.pose_landmarks.landmark
                
                # Get coordinates
                left_shoulder = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                right_shoulder = [landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].y]
                
                left_hip = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                right_hip = [landmarks[mp_pose.PoseLandmark.RIGHT_HIP.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_HIP.value].y]
                
                left_knee = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]
                right_knee = [landmarks[mp_pose.PoseLandmark.RIGHT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_KNEE.value].y]
                
                left_ankle = [landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].y]
                right_ankle = [landmarks[mp_pose.PoseLandmark.RIGHT_ANKLE.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_ANKLE.value].y]
                
                # Center of Gravity (between hips)
                cg_x = (left_hip[0] + right_hip[0]) / 2
                cg_y = (left_hip[1] + right_hip[1]) / 2
                
                # Check for single-leg balance pose (Tree Pose)
                # By checking vertical difference of ankles (if one ankle is raised off the floor)
                ankle_diff_y = abs(left_ankle[1] - right_ankle[1])
                is_balancing = ankle_diff_y > 0.05
                
                stability_score = 100
                deviation = 0.0
                status_text = ""
                gravity_load = "Neutralized"
                
                if is_balancing:
                    # Supporting foot is the lower ankle (larger y value)
                    if left_ankle[1] > right_ankle[1]:
                        support_x = left_ankle[0]
                        support_y = left_ankle[1]
                    else:
                        support_x = right_ankle[0]
                        support_y = right_ankle[1]
                        
                    # Deviation of CoG from vertical gravity line of supporting foot
                    deviation = abs(cg_x - support_x)
                    
                    # Convert deviation to stability score:
                    # Under 0.015 deviation is 100% stability. Over 0.08 deviation is 0% stability.
                    stability_score = max(0, min(100, int((1 - (deviation - 0.015) / (0.08 - 0.015)) * 100)))
                    if deviation <= 0.015:
                        stability_score = 100
                        
                    cg_pixel = (int(cg_x * w), int(cg_y * h))
                    gravity_floor = (int(support_x * w), h)
                    support_pixel = (int(support_x * w), int(support_y * h))
                    
                    # Render gravity lines and feedback based on stability
                    if stability_score >= 95:
                        # Blue color: Antigravity Active: Gravity Neutralized
                        status_text = "Antigravity Active: Gravity Neutralized"
                        gravity_load = "Neutralized"
                        color = (255, 120, 0) # BGR: Blue (Mavi renk)
                        
                        # Draw glowing blue lines
                        cv2.line(image, cg_pixel, support_pixel, color, 4)
                        cv2.line(image, support_pixel, gravity_floor, color, 4)
                        cv2.circle(image, cg_pixel, 10, color, -1)
                        # Add a blue glow effect text background
                        cv2.putText(image, status_text, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2, cv2.LINE_AA)
                    elif stability_score < 75:
                        # Red color: Gravity Load: High
                        status_text = "Gravity Load: High"
                        gravity_load = "High"
                        color = (0, 0, 255) # BGR: Red
                        
                        cv2.line(image, cg_pixel, support_pixel, color, 3)
                        cv2.line(image, support_pixel, gravity_floor, color, 3)
                        cv2.circle(image, cg_pixel, 8, color, -1)
                        cv2.putText(image, status_text, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2, cv2.LINE_AA)
                        cv2.putText(image, "Adjust Center of Gravity to stabilize!", (10, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 165, 255), 2, cv2.LINE_AA)
                    else:
                        # Orange/Yellow color: Gravity Load: Moderate
                        status_text = "Gravity Load: Moderate"
                        gravity_load = "Moderate"
                        color = (0, 165, 255) # BGR: Orange
                        
                        cv2.line(image, cg_pixel, support_pixel, color, 2)
                        cv2.line(image, support_pixel, gravity_floor, color, 2)
                        cv2.circle(image, cg_pixel, 6, color, -1)
                        cv2.putText(image, status_text, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2, cv2.LINE_AA)
                else:
                    # Normal alignment check
                    stability_score = 100
                    deviation = 0.0
                    status_text = "ANTIGRAVITY ALIGNMENT: OPTIMAL"
                    gravity_load = "Neutralized"
                    
                    cg_pixel = (int(cg_x * w), int(cg_y * h))
                    gravity_floor = (int(cg_x * w), h)
                    
                    color = (255, 255, 0) # Cyan/Yellow
                    cv2.line(image, cg_pixel, gravity_floor, (255, 255, 255), 2)
                    cv2.circle(image, cg_pixel, 6, color, -1)
                    cv2.putText(image, status_text, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2, cv2.LINE_AA)
                    cv2.putText(image, "Calibration active. Double-leg standing.", (10, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2, cv2.LINE_AA)
                
                # Update global pose data dictionary
                global latest_pose_data
                latest_pose_data = {
                    "is_balancing": bool(is_balancing),
                    "stability_score": int(stability_score),
                    "deviation": float(deviation),
                    "status": status_text,
                    "gravity_load": gravity_load,
                    "left_shoulder": [float(left_shoulder[0]), float(left_shoulder[1])],
                    "right_shoulder": [float(right_shoulder[0]), float(right_shoulder[1])],
                    "left_hip": [float(left_hip[0]), float(left_hip[1])],
                    "right_hip": [float(right_hip[0]), float(right_hip[1])],
                    "left_knee": [float(left_knee[0]), float(left_knee[1])],
                    "right_knee": [float(right_knee[0]), float(right_knee[1])],
                    "left_ankle": [float(left_ankle[0]), float(left_ankle[1])],
                    "right_ankle": [float(right_ankle[0]), float(right_ankle[1])],
                }

            except Exception as e:
                # Handle tracking loss
                latest_pose_data["status"] = "TRACKING LOST"
                cv2.putText(image, "TRACKING LOST - Align Body", (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2, cv2.LINE_AA)
            
            # Render detections overlay
            if results.pose_landmarks:
                mp_drawing.draw_landmarks(
                    image, 
                    results.pose_landmarks, 
                    mp_pose.POSE_CONNECTIONS,
                    mp_drawing.DrawingSpec(color=(245,117,66), thickness=2, circle_radius=2), 
                    mp_drawing.DrawingSpec(color=(245,66,230), thickness=2, circle_radius=2) 
                )               
            
            # Show output
            cv2.imshow('AstroFit AI - Gravity Tracker', image)

            if cv2.waitKey(10) & 0xFF == ord('q'):
                break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == '__main__':
    main()
