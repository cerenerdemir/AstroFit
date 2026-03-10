import React, { useState } from 'react';
import { Origin, Horoscope } from 'circular-natal-horoscope-js/dist/index.js';

// ASTROLOGY & ELEMENT DATA
const ELEMENTS = {
  earth: {
    name: 'Earth (Toprak)',
    color: '#10b981',
    deficiencyImpact: '85% probability of joint stiffness, lack of grounding, and feeling rigid.',
    aiAction: 'AetherForm AI reduces gravity resistance by 30% to ease joint load, suggesting deep stretching and grounding poses.',
    poses: [
      { name: 'Bird of Paradise', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Bird+of+Paradise+yoga+pose' },
      { name: 'Goddess Pose', image: 'https://images.unsplash.com/photo-1599901860904-17e08c690b25?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Goddess+yoga+pose' },
      { name: 'Plank Pose', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8f611a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Plank+yoga+pose' },
      { name: 'Mountain Pose', image: 'https://images.unsplash.com/photo-1552196563-55259265101a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Mountain+yoga+pose' },
      { name: 'Low Lunge', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Low+Lunge+yoga+pose' }
    ]
  },
  fire: {
    name: 'Fire (Ateş)',
    color: '#ef4444',
    deficiencyImpact: '70% probability of muscle fatigue, low energy, and lack of motivation.',
    aiAction: 'AetherForm AI simulates a dynamic, low-gravity environment with warming visuals to ignite your core heat safely.',
    poses: [
      { name: 'Headstand', image: 'https://images.unsplash.com/photo-1552286450-327c5ce59af4?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Headstand+yoga+pose' },
      { name: 'Half-moon', image: 'https://images.unsplash.com/photo-1588286840104-a4bba8f3e5b3?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Half-moon+yoga+pose' },
      { name: 'Happy Baby', image: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Happy+Baby+yoga+pose' },
      { name: 'Warrior II', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Warrior+II+yoga+pose' },
      { name: 'Chair Pose', image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Chair+yoga+pose' }
    ]
  },
  air: {
    name: 'Air (Hava)',
    color: '#f59e0b',
    deficiencyImpact: '65% probability of losing balance, mental fog, and poor coordination.',
    aiAction: 'AetherForm AI analyzes center of gravity and applies a hovering effect with balance alignment lines.',
    poses: [
      { name: 'Tree Pose', image: 'https://images.unsplash.com/photo-1588286840104-a4bba8f3e5b3?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Tree+yoga+pose' },
      { name: 'Crow Pose', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Crow+yoga+pose' },
      { name: 'Camel Pose', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Camel+yoga+pose' },
      { name: 'Eagle Pose', image: 'https://images.unsplash.com/photo-1552286450-327c5ce59af4?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Eagle+yoga+pose' },
      { name: 'Dancer Pose', image: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Dancer+yoga+pose' }
    ]
  },
  water: {
    name: 'Water (Su)',
    color: '#3b82f6',
    deficiencyImpact: '50% probability of low muscle tone, stiffness, or emotional blockage.',
    aiAction: 'AetherForm AI creates a fluid, buoyant resistance environment similar to moving through water.',
    poses: [
      { name: 'Lotus Pose', image: 'https://images.unsplash.com/photo-1552196563-55259265101a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Lotus+yoga+pose' },
      { name: 'Warrior I', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Warrior+I+yoga+pose' },
      { name: "Child's Pose", image: 'https://images.unsplash.com/photo-1599901860904-17e08c690b25?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Child\'s+yoga+pose' },
      { name: 'Pigeon Pose', image: 'https://images.unsplash.com/photo-1588286840104-a4bba8f3e5b3?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Pigeon+yoga+pose' },
      { name: 'Cobra Pose', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8f611a?auto=format&fit=crop&q=80&w=400', video: 'https://www.youtube.com/results?search_query=Cobra+yoga+pose' }
    ]
  }
};

// Helper to generate a 21-day plan based on the deficient element
const generate21DayPlan = (element) => {
  const plan = [];
  const elData = ELEMENTS[element];
  const phases = [
    { name: 'Phase 1: Alignment & Introduction (Days 1-7)', focus: 'Building a foundation' },
    { name: 'Phase 2: Core Strengthening & Balance (Days 8-14)', focus: 'Integrating Antigravity AI correction' },
    { name: 'Phase 3: Deep Integration (Days 15-21)', focus: 'Mastering element balance' }
  ];

  for (let i = 1; i <= 21; i++) {
    const phaseIndex = Math.floor((i - 1) / 7);
    const pose = elData.poses[i % elData.poses.length];
    plan.push({
      day: i,
      phase: phases[phaseIndex].name,
      focus: phases[phaseIndex].focus,
      routine: `${pose.name} & Supporting Sequences`,
      image: pose.image,
      videoBtnUrl: pose.video,
      duration: '45 mins',
      gravitySetting: phaseIndex === 0 ? 'High Assistance' : phaseIndex === 1 ? 'Moderate Assistance' : 'Low Assistance'
    });
  }
  return plan;
};

// Improved astrology calculator with real astronomical mapping for Sun Sign
// Uses circular-natal-horoscope-js for ephemeris accuracy
const calculateBirthChart = (name, date, time, lat, lng) => {
  // 1. Parse date strictly from local YYYY-MM-DD input avoids UTC date-shifting bugs
  const [yearStr, monthStr, dayStr] = date.split('-');
  const year = parseInt(yearStr);
  const month = parseInt(monthStr) - 1; // 0-11 for ephemeris
  const day = parseInt(dayStr);
  
  let timeStr = time || "12:00";
  let [hours, mins] = timeStr.split(':').map(Number);
  
  // Safe fallback to London if user somehow skipped lat/lng
  const latitude = lat || 51.5074;
  const longitude = lng || -0.1278;

  const origin = new Origin({
    year: year,
    month: month,
    date: day,
    hour: hours,
    minute: mins,
    latitude: latitude,
    longitude: longitude,
  });

  const horoscope = new Horoscope({
    origin: origin,
    houseSystem: "placidus",
    zodiac: "tropical",
    aspectPoints: [],
    aspectWithPoints: [],
    aspectTypes: [],
    customOrbs: {},
    language: 'en'
  });

  const getElementFromSignName = (signName) => {
    const fire = ['Aries', 'Leo', 'Sagittarius'];
    const earth = ['Taurus', 'Virgo', 'Capricorn'];
    const air = ['Gemini', 'Libra', 'Aquarius'];
    const water = ['Cancer', 'Scorpio', 'Pisces'];
    if (fire.includes(signName)) return 'fire';
    if (earth.includes(signName)) return 'earth';
    if (air.includes(signName)) return 'air';
    return 'water';
  };

  // 2. Fetch the "Big 3" for UI display
  const sunSign = horoscope.CelestialBodies.sun.Sign.label;
  const moonSign = horoscope.CelestialBodies.moon.Sign.label;
  const ascendantSign = horoscope.Ascendant.Sign.label;

  // 3. Tally Exact Elemental Distribution based on all planetary bodies
  // Standard weighted system: Asc(20), Sun(20), Moon(20), Mercury(8), Venus(8), Mars(8), Jupiter(4), Saturn(4), Uranus(3), Neptune(3), Pluto(2)
  let dist = { earth: 0, fire: 0, air: 0, water: 0 }; 
  
  const addWeight = (planetKey, weight) => {
    let sign;
    if (planetKey === 'ascendant') {
       sign = horoscope.Ascendant.Sign.label;
    } else {
       sign = horoscope.CelestialBodies[planetKey].Sign.label;
    }
    dist[getElementFromSignName(sign)] += weight;
  };

  addWeight('ascendant', 20);
  addWeight('sun', 20);
  addWeight('moon', 20);
  addWeight('mercury', 8);
  addWeight('venus', 8);
  addWeight('mars', 8);
  addWeight('jupiter', 4);
  addWeight('saturn', 4);
  addWeight('uranus', 3);
  addWeight('neptune', 3);
  addWeight('pluto', 2);

  const distribution = [
    { element: 'earth', value: dist.earth },
    { element: 'fire', value: dist.fire },
    { element: 'air', value: dist.air },
    { element: 'water', value: dist.water },
  ];
  
  // Sort to find the lowest (deficient) element
  distribution.sort((a, b) => a.value - b.value);
  const deficient = distribution[0];
  const dominant = distribution[3];

  return {
    distribution,       // Sorted weakest to strongest
    deficientElement: deficient.element,
    dominantElement: dominant.element,
    sunSign: sunSign,
    moonSign: moonSign,
    ascendantSign: ascendantSign,
    plan: generate21DayPlan(deficient.element)
  };
};

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', date: '', time: '', location: '', lat: null, lng: null });
  const [chartResult, setChartResult] = useState(null);

  // Autocomplete states
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLocationChange = async (e) => {
    const val = e.target.value;
    setFormData({ ...formData, location: val });
    
    if (val.length > 2) {
      setIsSearchingLocation(true);
      try {
        const res = await fetch(`https://photon.komoot.io/api/?q=${val}&layer=city`);
        const data = await res.json();
        // Extract unique City, Country pairs along with lat/lng
        const suggestions = data.features.map(f => {
           let city = f.properties.city || f.properties.name;
           let country = f.properties.country;
           return {
              label: `${city}, ${country}`,
              lat: f.geometry.coordinates[1],
              lng: f.geometry.coordinates[0]
           };
        })
        .filter((v, i, a) => a.findIndex(t => t.label === v.label) === i && !v.label.includes('undefined'))
        .slice(0, 5); 
        
        setLocationSuggestions(suggestions);
      } catch (err) {
        console.error("Geocoding API error:", err);
      }
      setIsSearchingLocation(false);
    } else {
      setLocationSuggestions([]);
    }
  };

  const handleSelectLocation = (locObj) => {
    setFormData({ ...formData, location: locObj.label, lat: locObj.lat, lng: locObj.lng });
    setLocationSuggestions([]);
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.location) return;
    
    setStep(2); // Loading simulation
    setTimeout(() => {
      const result = calculateBirthChart(formData.name, formData.date, formData.time, formData.lat, formData.lng);
      setChartResult(result);
      setStep(3);
    }, 2000);
  };

  return (
    <>
      <div className="cosmic-bg"></div>
      <div className="app-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Outfit, sans-serif' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '1rem' }}>
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: '700', 
            marginBottom: '1rem', 
            background: 'linear-gradient(to right, #e879f9, #8b5cf6, #3b82f6)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            AetherForm AI
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Enter your exact birth details. Our system calculates your elemental deficiency and creates a custom 21-day AetherForm Yoga/Pilates plan to restore your body's balance.
          </p>
        </header>

        <main className={`glass theme-${chartResult ? chartResult.deficientElement : 'default'}`} style={{ 
          padding: '3rem', 
          borderRadius: '24px', 
          maxWidth: step === 3 ? '1000px' : '600px', 
          margin: '0 auto',
          transition: 'all 0.5s ease',
          boxShadow: chartResult ? `0 4px 50px ${ELEMENTS[chartResult.deficientElement].color}40` : '0 4px 30px rgba(0,0,0,0.5)'
        }}>
          
          {step === 1 && (
            <div style={{ animation: 'fadeIn 0.5s ease-in' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Create Your Birth Chart</h2>
              <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Full Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleInputChange} 
                    style={{ padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '1.1rem' }} 
                    placeholder="e.g. Jane Doe" />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <label style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Date of Birth</label>
                    <input type="date" name="date" required value={formData.date} onChange={handleInputChange} 
                      style={{ padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '1.1rem' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <label style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Time of Birth</label>
                    <input type="time" name="time" value={formData.time} onChange={handleInputChange} 
                      style={{ padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '1.1rem' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative' }}>
                  <label style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Location of Birth (City, Country)</label>
                  <input type="text" name="location" value={formData.location} onChange={handleLocationChange} required autoComplete="off"
                    style={{ padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '1.1rem' }} 
                    placeholder="Start typing your birth city..." />
                    
                  {/* Autocomplete Dropdown */}
                  {locationSuggestions.length > 0 && (
                    <div style={{ 
                      position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, marginTop: '0.5rem',
                      background: 'rgba(20, 20, 30, 0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px', overflow: 'hidden', backdropFilter: 'blur(10px)'
                    }}>
                      {locationSuggestions.map((loc, idx) => (
                        <div key={idx} 
                          onClick={() => handleSelectLocation(loc)}
                          style={{ padding: '1rem', cursor: 'pointer', color: 'white', borderBottom: idx < locationSuggestions.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}
                          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          📍 {loc.label}
                        </div>
                      ))}
                    </div>
                  )}
                  {isSearchingLocation && <div style={{ position: 'absolute', right: '1rem', top: '2.5rem', color: 'var(--text-secondary)' }}>Searching Maps...</div>}
                </div>

                <button type="submit" style={{
                  marginTop: '1rem', padding: '1.2rem', borderRadius: '50px', border: 'none',
                  background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)', color: 'white', fontSize: '1.2rem', fontWeight: 'bold'
                }}>
                  Analyze Elements
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div style={{ animation: 'fadeIn 0.5s ease-in', textAlign: 'center', padding: '4rem 0' }}>
              <div style={{ fontSize: '4rem', marginBottom: '2rem', animation: 'spin 3s linear infinite' }}>✺</div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Calculating Astral Geometry...</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Processing planetary positions and elemental distributions for {formData.name}</p>
            </div>
          )}

          {step === 3 && chartResult && (
            <div style={{ animation: 'fadeIn 0.5s ease-in' }}>
              <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1rem', cursor: 'pointer' }}>← Restart</button>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }}>
                
                {/* Left Column: Chart Summary */}
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '2rem', borderRadius: '16px', borderTop: `4px solid ${ELEMENTS[chartResult.deficientElement].color}` }}>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{formData.name}'s Chart</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Born on {formData.date}</p>
                  
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'block', marginBottom: '0.2rem' }}>Sun</span>
                      <strong>{chartResult.sunSign}</strong>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'block', marginBottom: '0.2rem' }}>Moon</span>
                      <strong>{chartResult.moonSign}</strong>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'block', marginBottom: '0.2rem' }}>Ascendant</span>
                      <strong>{chartResult.ascendantSign}</strong>
                    </div>
                  </div>

                  <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Elemental Breakdown</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    {chartResult.distribution.slice().reverse().map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ color: ELEMENTS[item.element].color, fontWeight: 'bold' }}>{ELEMENTS[item.element].name}</span>
                        <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', height: '8px', margin: '0 1rem', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ width: `${item.value}%`, height: '100%', backgroundColor: ELEMENTS[item.element].color }}></div>
                        </div>
                        <span>{item.value}%</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', borderLeft: `3px solid ${ELEMENTS[chartResult.deficientElement].color}`}}>
                    <h4 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Critical Deficiency Detected</h4>
                    <p style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Lacking {ELEMENTS[chartResult.deficientElement].name}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{ELEMENTS[chartResult.deficientElement].deficiencyImpact}</p>
                  </div>
                </div>

                {/* Right Column: The 21-Day Plan */}
                <div>
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: ELEMENTS[chartResult.deficientElement].color }}>
                    The 21-Day Restoration Plan
                  </h2>
                  <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                    {ELEMENTS[chartResult.deficientElement].aiAction}
                  </p>

                  <div style={{ height: '500px', overflowY: 'auto', paddingRight: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {chartResult.plan.map((dayPlan, index) => {
                      const isNewPhase = index === 0 || dayPlan.phase !== chartResult.plan[index-1].phase;
                      
                      return (
                        <div key={dayPlan.day}>
                          {isNewPhase && (
                            <div style={{ margin: '2rem 0 1rem 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.2)' }}></div>
                              <h3 style={{ fontSize: '1.3rem', color: 'white' }}>{dayPlan.phase}</h3>
                              <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.2)' }}></div>
                            </div>
                          )}
                          <div style={{ 
                            background: 'rgba(255,255,255,0.03)', 
                            border: '1px solid rgba(255,255,255,0.1)', 
                            padding: '1.2rem', 
                            borderRadius: '12px',
                            display: 'flex',
                            gap: '1.5rem',
                            alignItems: 'center'
                          }}>
                            {/* Visual Thumbnail */}
                            <div style={{ 
                                width: '80px', 
                                height: '80px', 
                                borderRadius: '12px', 
                                overflow: 'hidden',
                                flexShrink: 0,
                                boxShadow: `0 0 15px ${ELEMENTS[chartResult.deficientElement].color}40`,
                                border: `2px solid ${ELEMENTS[chartResult.deficientElement].color}`
                            }}>
                                <img 
                                  src={dayPlan.image} 
                                  alt={dayPlan.routine} 
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                  onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const parent = e.currentTarget.parentElement;
                                      parent.style.background = `linear-gradient(135deg, ${ELEMENTS[chartResult.deficientElement].color}20, ${ELEMENTS[chartResult.deficientElement].color}60)`;
                                      parent.style.display = 'flex';
                                      parent.style.alignItems = 'center';
                                      parent.style.justifyContent = 'center';
                                      parent.style.fontSize = '2.5rem';
                                      const emoji = document.createTextNode('🧘‍♀️');
                                      parent.appendChild(emoji);
                                  }}
                                />
                            </div>

                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.3rem' }}>
                                <div style={{ background: ELEMENTS[chartResult.deficientElement].color, color: '#000', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                  Day {dayPlan.day}
                                </div>
                                <h4 style={{ fontSize: '1.2rem', margin: 0 }}>{dayPlan.routine}</h4>
                              </div>
                              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>AI Assist Level: {dayPlan.gravitySetting} • {dayPlan.duration}</p>
                            </div>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <a href={dayPlan.videoBtnUrl} target="_blank" rel="noopener noreferrer" style={{
                                  background: 'linear-gradient(45deg, #ef4444, #f97316)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', fontSize: '0.9rem', fontWeight: 'bold'
                                }}>
                                  ▶ Watch Video
                                </a>
                                <button style={{
                                  background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem'
                                }}>
                                  Start Session
                                </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}
        </main>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        /* Custom scrollbar for the plan list */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.4); }
      `}</style>
    </>
  );
}

export default App;
