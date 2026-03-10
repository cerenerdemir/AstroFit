import cv2
import mediapipe as mp
import numpy as np

# MediaPipe utilities
mp_pose = mp.solutions.pose
mp_drawing = mp.solutions.drawing_utils

def main():
    print("Welcome to AstroFit AI - Gravity Engine Simulator")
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
            
            try:
                landmarks = results.pose_landmarks.landmark
                
                # Get coordinates for checking shoulders
                left_shoulder = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                right_shoulder = [landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_SHOULDER.value].y]
                
                # Get coordinates for center of gravity (approx between hips)
                left_hip = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                right_hip = [landmarks[mp_pose.PoseLandmark.RIGHT_HIP.value].x, landmarks[mp_pose.PoseLandmark.RIGHT_HIP.value].y]
                
                cg_x = (left_hip[0] + right_hip[0]) / 2
                cg_y = (left_hip[1] + right_hip[1]) / 2
                
                h, w, c = image.shape
                
                # Draw Gravity Line
                cg_pixel = (int(cg_x * w), int(cg_y * h))
                gravity_floor = (int(cg_x * w), h)
                
                # Evaluate Balance
                shoulder_diff = abs(left_shoulder[1] - right_shoulder[1])
                
                if shoulder_diff > 0.05:
                    status = "WARNING: HIGH GRAVITY LOAD DETECTED"
                    color = (0, 0, 255) # Red for danger/heavy load
                    cv2.putText(image, status, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2, cv2.LINE_AA)
                    cv2.putText(image, "Adjust posture to reduce joint stress", (10, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 165, 255), 2, cv2.LINE_AA)
                    cv2.line(image, cg_pixel, gravity_floor, color, 3)
                else:
                    status = "ANTIGRAVITY ALIGNMENT: OPTIMAL"
                    color = (255, 255, 0) # Cyan/Yellow for Antigravity mode activated
                    cv2.putText(image, status, (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.8, color, 2, cv2.LINE_AA)
                    cv2.putText(image, "Perfect balance. Gravity neutralized.", (10, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 0), 2, cv2.LINE_AA)
                    cv2.line(image, cg_pixel, gravity_floor, (255, 255, 255), 2)
                    
            except Exception as e:
                pass
            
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
