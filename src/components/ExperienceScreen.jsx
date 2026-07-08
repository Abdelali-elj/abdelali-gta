import React, { useEffect } from 'react';

export default function ExperienceScreen({ onNextMission, onClickSound }) {
  const handleNextMission = () => {
    onClickSound();
    if (onNextMission) onNextMission();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') handleNextMission();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNextMission, onClickSound]);

  return (
    <div className="game-screen rpg-dashboard scan-lines">
      <h2 className="screen-title rpg-title">MISSION 3 : EXPERIENCE & EDUCATION</h2>
      
      <div className="rpg-grid">
        {/* Column 1: Timeline */}
        <div className="rpg-col" style={{ flex: 1.5 }}>
          <div className="rpg-panel">
            <h3>🏛️ ACADEMY LOG</h3>
            <div className="progress-map" style={{ textAlign: 'left', paddingLeft: '20px' }}>
              <div className="map-node completed" style={{ minWidth: '200px' }}>2024 → Obtained Baccalaureate Degree</div>
              <div className="map-line" style={{ paddingLeft: '20px' }}>│<br/>▼</div>
              <div className="map-node completed" style={{ minWidth: '200px' }}>2025 → Learned HTML/CSS/JS/PHP/mySql</div>
              <div className="map-line" style={{ paddingLeft: '20px' }}>│<br/>▼</div>
              <div className="map-node completed" style={{ minWidth: '200px' }}>2026 → React & Laravel & Mysql & NoSql</div>
              <div className="map-line" style={{ paddingLeft: '20px' }}>│<br/>▼</div>
              <div className="map-node completed" style={{ minWidth: '200px' }}>2026 → Get diploma of Full Stack developer</div>
              <div className="map-line" style={{ paddingLeft: '20px' }}>│<br/>▼</div>
              <div className="map-node current" style={{ minWidth: '200px' }}>2026 → 1 month internship in BrandShift agency</div>
            </div>
          </div>
        </div>

        {/* Column 2: Details */}
        <div className="rpg-col">
          <div className="rpg-panel">
            <h3>🎓 Formations & Diplomas</h3>
            <ul className="achievements-list">
              <li>✔ Full stack diplome (2years)</li>
              <li>✔ Certificat in fundamental of cybersecurity</li>
              <li>✔ Certificat in javascript essentiel 1&2</li>
              <li>✔ Certificat in python essentiel 1&2</li>
            </ul>
          </div>
          
          <div className="rpg-panel">
            <h3>🗣️ Languages</h3>
            <div className="skills-list">
              <div className="skill-item">
                <span className="skill-name">Arabic</span>
                <span className="skill-bar">Native</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">English</span>
                <span className="skill-bar">Professional</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">French</span>
                <span className="skill-bar">Intermediate</span>
              </div>
            </div>
          </div>

          <div className="rpg-panel">
            <h3>🧠 Soft Skills</h3>
            <div className="inventory-grid">
              <div className="inv-slot">Problem Solving</div>
              <div className="inv-slot">Teamwork</div>
              <div className="inv-slot">Communication</div>
              <div className="inv-slot">Adaptability</div>
              <div className="inv-slot">Time Management</div>
              <div className="inv-slot">Leadership</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="rpg-footer">
        <button className="next-mission-btn" onClick={handleNextMission}>
          [NEXT MISSION ▶]
        </button>
      </div>
    </div>
  );
}
