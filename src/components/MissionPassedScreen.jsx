import React, { useEffect, useState } from 'react';

// Play respect/mission passed sound if available
const passedAudio = new Audio('/mission-passed.bin');
passedAudio.volume = 0.6;

export default function MissionPassedScreen({ onComplete, unlockedMission = 'PROJECTS' }) {
  const [xp, setXp] = useState(0);

  useEffect(() => {
    passedAudio.currentTime = 0;
    passedAudio.play().catch(() => {});

    // Animate XP from 0 to 500 after a 1-second delay (to match CSS fade-in)
    let currentXp = 0;
    const targetXp = 500;
    const duration = 1500; // 1.5 seconds to count up
    const intervalTime = 30; // update every 30ms
    const step = (targetXp / (duration / intervalTime));
    
    let counter;
    const startDelay = setTimeout(() => {
      counter = setInterval(() => {
        currentXp += step;
        if (currentXp >= targetXp) {
          setXp(targetXp);
          clearInterval(counter);
        } else {
          setXp(Math.floor(currentXp));
        }
      }, intervalTime);
    }, 1000);

    // Automatically proceed after 5 seconds (increased slightly to fit animation)
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 5000);

    return () => {
      clearTimeout(startDelay);
      clearInterval(counter);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className="mission-passed-screen">
      <h1 className="passed-title">MISSION PASSED!</h1>
      <h2 className="passed-reward">+${xp} XP</h2>
      <p className="passed-unlock">New Mission Unlocked: {unlockedMission}</p>
    </div>
  );
}
