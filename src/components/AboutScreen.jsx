import React, { useEffect, useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

const storyText = `I started coding in 2023 with a simple "Hello World".

Today, I build modern web applications and love turning ideas into real products.

The mission continues...`;

export default function AboutScreen({ onNextMission, onClickSound }) {
  const { displayedText } = useTypewriter(storyText, 40);
  const [activeTab, setActiveTab] = useState('PROFILE');

  const handleNextMission = () => {
    onClickSound();
    if (onNextMission) onNextMission();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        handleNextMission();
      }
      // Handle Left/Right arrow keys for tabs
      if (e.key === 'ArrowRight') {
        onClickSound();
        setActiveTab(prev => {
          if (prev === 'PROFILE') return 'STORY';
          if (prev === 'STORY') return 'STATS';
          if (prev === 'STATS') return 'GOALS';
          return 'PROFILE';
        });
      }
      if (e.key === 'ArrowLeft') {
        onClickSound();
        setActiveTab(prev => {
          if (prev === 'PROFILE') return 'GOALS';
          if (prev === 'GOALS') return 'STATS';
          if (prev === 'STATS') return 'STORY';
          return 'PROFILE';
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextMission, onClickSound]);

  return (
    <div className="pause-menu-container scan-lines">
      
      <div className="pause-menu-header">
        <h2 className="pause-menu-title">
          MISSION I : THE BEGINNING
        </h2>
        <div className="pause-menu-tabs-container">
          <div className="pause-menu-tabs">
            <div className={`pause-tab ${activeTab === 'PROFILE' ? 'active' : ''}`} onClick={() => { onClickSound(); setActiveTab('PROFILE'); }}>PROFILE</div>
            <div className={`pause-tab ${activeTab === 'STORY' ? 'active' : ''}`} onClick={() => { onClickSound(); setActiveTab('STORY'); }}>STORY</div>
            <div className={`pause-tab ${activeTab === 'STATS' ? 'active' : ''}`} onClick={() => { onClickSound(); setActiveTab('STATS'); }}>STATS</div>
            <div className={`pause-tab ${activeTab === 'GOALS' ? 'active' : ''}`} onClick={() => { onClickSound(); setActiveTab('GOALS'); }}>GOALS</div>
          </div>
        </div>
      </div>

      <div className="pause-menu-content-wrapper">
        
        {/* Left Panel: Profile Card */}
        <div className="pause-profile-card">
          <div className="pause-profile-header">
            <img src="/pp1.jpeg" className="pause-profile-avatar" alt="Abdo" />
            <div className="pause-profile-info">
              <h3 className="pause-profile-name">Abdo</h3>
              <div className="pause-profile-role">Full Stack Developer</div>
              <div className="pause-profile-level">LEVEL 20</div>
              
              <div className="pause-xp-text">XP: 7560 / 10000</div>
              <div className="pause-xp-row">
                <div className="pause-xp-bar">
                  <div className="pause-xp-fill" style={{ width: '78%' }}></div>
                </div>
                <span className="pause-xp-percent">78%</span>
              </div>
            </div>
          </div>

          <div className="pause-profile-details">
            <div className="pause-detail-row">
              <span className="pause-icon-pin">📍</span> Morocco, Africa
            </div>
            <div className="pause-detail-row">
              <div className="pause-icon-status"></div> Available for work
            </div>
          </div>
        </div>

        {/* Right Panel: Dynamic Content based on Tab */}
        <div className="pause-story-card">
          <div className="pause-story-bg-overlay"></div>
          <div className="pause-story-content">
            {activeTab === 'PROFILE' && (
              <>
                <div className="pause-story-title">PROFILE SUMMARY</div>
                <div className="pause-story-text">
                  I am Abdelali Elarj, a highly motivated Full Stack Developer based in Morocco, Africa.
                  <br /><br />
                  I specialize in designing and building scalable web architectures, crafting intuitive user interfaces, and turning complex problems into elegant solutions.
                  <br /><br />
                  <span className="pause-story-highlight">Ready for new opportunities.</span>
                </div>
              </>
            )}

            {activeTab === 'STORY' && (
              <>
                <div className="pause-story-title">STORY MODE</div>
                <div className="pause-story-text">
                  {displayedText}<span className="cursor-blink">_</span>
                </div>
              </>
            )}

          {activeTab === 'STATS' && (
            <>
              <div className="pause-story-title">STATS & ACHIEVEMENTS</div>
              <div style={{ display: 'flex', gap: '40px' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#fff', borderBottom: '1px solid #333', paddingBottom: '10px', marginTop: 0 }}>🏆 Achievements</h3>
                  <ul style={{ color: '#ccc', fontSize: '16px', lineHeight: '1.8', listStyleType: 'none', padding: 0 }}>
                    <li>✔ Delivered +10 Freelance Projects</li>
                    <li>✔ Architected Scalable Backends</li>
                    <li>✔ Deployed Full-Stack Apps</li>
                    <li>✔ Orchestrated Secure REST APIs</li>
                    <li>✔ Built Custom React Interfaces</li>
                    <li>✔ Advanced State Management</li>
                  </ul>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#fff', borderBottom: '1px solid #333', paddingBottom: '10px', marginTop: 0 }}>🗺️ Progress</h3>
                  <ul style={{ color: '#ccc', fontSize: '16px', lineHeight: '1.8', listStyleType: 'none', padding: 0 }}>
                    <li style={{ color: '#4CAF50' }}>✔ Student</li>
                    <li style={{ color: '#4CAF50' }}>✔ Frontend</li>
                    <li style={{ color: '#4CAF50' }}>✔ Backend</li>
                    <li style={{ color: '#4CAF50' }}>✔ Full Stack</li>
                    <li style={{ color: '#ffaa00', fontWeight: 'bold' }}>► Freelancer 🔥</li>
                    <li style={{ color: '#888' }}>🔒 Software Engineer</li>
                  </ul>
                </div>
              </div>
            </>
          )}

          {activeTab === 'GOALS' && (
            <>
              <div className="pause-story-title">CURRENT OBJECTIVES</div>
              <ul style={{ color: '#ccc', fontSize: '18px', lineHeight: '2.0', listStyleType: 'none', padding: 0 }}>
                <li><span style={{ color: '#ffaa00', marginRight: '10px' }}>■</span> Find internship.</li>
                <li><span style={{ color: '#ffaa00', marginRight: '10px' }}>■</span> Gain experience.</li>
                <li><span style={{ color: '#ffaa00', marginRight: '10px' }}>■</span> Build useful products.</li>
                <li><span style={{ color: '#ffaa00', marginRight: '10px' }}>■</span> Become Senior Full Stack Developer.</li>
              </ul>
            </>
            )}
          </div>
        </div>

      </div>
      
    </div>
  );
}
