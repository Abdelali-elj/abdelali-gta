import React, { useEffect } from 'react';

export default function SkillsScreen({ onNextMission, onClickSound }) {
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
      <h2 className="screen-title rpg-title">MISSION 2 : SKILLS & ARSENAL</h2>
      
      <div className="rpg-grid">
        {/* Column 1: Player Stats & Stack */}
        <div className="rpg-col">
          <div className="rpg-panel">
            <h3>⚡ Player Stats</h3>
            <div className="char-stats">
              <div className="portrait-box">
                <img src="/pp2.jpeg" className="portrait-img" alt="Portrait 2" />
              </div>
              <ul className="stats-list">
                <li><span className="stat-label">Experience Level:</span> Advanced</li>
                <li><span className="stat-label">Specialization:</span> Full Stack Web</li>
                <li><span className="stat-label">Coding Hours:</span> 5000+</li>
                <li><span className="stat-label">Bugs Squashed:</span> Countless</li>
              </ul>
            </div>
          </div>
          
          <div className="rpg-panel">
            <h3>🔥 Favorite Stack</h3>
            <ul className="achievements-list">
              <li>✔ React.js (Frontend)</li>
              <li>✔ Laravel (Backend)</li>
              <li>✔ Tailwind CSS (Styling)</li>
              <li>✔ MySQL (Database)</li>
            </ul>
          </div>
        </div>

        {/* Column 2: Skills */}
        <div className="rpg-col" style={{ flex: 1.5 }}>
          <div className="rpg-panel">
            <h3>📈 Combat Skills (Tech)</h3>
            <div className="skills-list">
              <div className="skill-item">
                <span className="skill-name">HTML5</span>
                <span className="skill-bar">██████████ 100%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">CSS3</span>
                <span className="skill-bar">█████████░ 90%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">JavaScript</span>
                <span className="skill-bar">█████████░ 90%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">React</span>
                <span className="skill-bar">████████░░ 80%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">PHP</span>
                <span className="skill-bar">████████░░ 80%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Laravel</span>
                <span className="skill-bar">████████░░ 80%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Node.js</span>
                <span className="skill-bar">███████░░░ 70%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">MySQL</span>
                <span className="skill-bar">███████░░░ 70%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">UI/UX</span>
                <span className="skill-bar">███████░░░ 70%</span>
              </div>
              <div className="skill-item">
                <span className="skill-name">Python</span>
                <span className="skill-bar">██████░░░░ 60%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Inventory */}
        <div className="rpg-col">
          <div className="rpg-panel">
            <h3>🎒 Arsenal (Inventory)</h3>
            <div className="inventory-grid">
              <div className="inv-slot">VS Code</div>
              <div className="inv-slot">Git</div>
              <div className="inv-slot">GitHub</div>
              <div className="inv-slot">Postman</div>
              <div className="inv-slot">Figma</div>
              <div className="inv-slot">Docker</div>
              <div className="inv-slot">NPM</div>
              <div className="inv-slot">Terminal</div>
              <div className="inv-slot">Vercel</div>
              <div className="inv-slot">Linux</div>
              <div className="inv-slot">ChatGPT</div>
              <div className="inv-slot">REST API</div>
            </div>
          </div>

          <div className="rpg-panel">
            <h3>🏅 Certificates</h3>
            <ul className="achievements-list">
              <li>✔ Full stack diplome (2years)</li>
              <li>✔ Certificat in fundamental of cybersecurity</li>
              <li>✔ Certificat in javascript essentiel 1&2</li>
              <li>✔ Certificat in python essentiel 1&2</li>
            </ul>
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
