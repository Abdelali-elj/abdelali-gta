import React from 'react';
import { useKeyboardNav } from '../hooks/useKeyboardNav';

const missions = [
  {
    id: 'MISSION_1',
    screenId: 'ABOUT',
    subtitle: 'MISSION I',
    title: 'THE BEGINNING',
    shortDesc: 'About me, my story and my goals.',
    longDesc: "Every legend has a beginning.\nHere's mine.\n\nA curious mind, a laptop,\nand a dream to build\nsomething great.",
    progress: '100%',
    img: '/pp1.jpeg'
  },
  {
    id: 'MISSION_2',
    screenId: 'MISSION_2',
    subtitle: 'MISSION II',
    title: 'SKILLS & ARSENAL',
    shortDesc: 'My skills, tools and technologies.',
    longDesc: 'A mechanic is only as good as his tools.\n\nHere is what I use to build\nmodern web applications\nand bring ideas to life.',
    progress: '0%',
    img: '/pp2.jpeg'
  },
  {
    id: 'MISSION_3',
    screenId: 'MISSION_3',
    subtitle: 'MISSION III',
    title: 'EXPERIENCE & EDUCATION',
    shortDesc: 'My journey and academic path.',
    longDesc: 'Experience earned the hard way.\n\nTake a look at the path\nI have walked to get where\nI am today.',
    progress: '0%',
    img: '/pp3.jpeg'
  },
  {
    id: 'MISSION_4',
    screenId: 'MISSION_4',
    subtitle: 'MISSION IV',
    title: 'CONTACT THE BOSS',
    shortDesc: 'Get in touch with me.',
    longDesc: 'Need a job done right?\n\nYou know who to call.\nLeave a message and we\nwill talk business.',
    progress: '0%',
    img: '/home pc.jpeg'
  }
];

export default function NewGameScreen({ onSelect, onHover, onClickSound }) {
  const handleEnter = (index) => {
    onClickSound();
    onSelect(missions[index].screenId, `${missions[index].subtitle}\n${missions[index].title}`);
  };

  const { selectedIndex, setSelectedIndex } = useKeyboardNav(
    missions.length,
    handleEnter,
    null,
    onHover
  );

  const selectedMission = missions[selectedIndex];

  return (
    <div className="new-game-hub scan-lines">
      <div className="new-game-header">new game</div>
      
      <div className="new-game-content">
        
        {/* Left Panel: Mission List */}
        <div className="new-game-left">
          {missions.map((mission, index) => (
            <div 
              key={mission.id}
              className={`new-game-mission-item ${selectedIndex === index ? 'selected' : ''}`}
              onMouseEnter={() => {
                if (selectedIndex !== index) {
                  onHover();
                  setSelectedIndex(index);
                }
              }}
              onClick={() => handleEnter(index)}
            >
              <img src={mission.img} alt={mission.title} className="new-game-mission-img" />
              <div className="new-game-mission-info">
                <div className="new-game-mission-subtitle">{mission.subtitle}</div>
                <div className="new-game-mission-title">{mission.title}</div>
                <div className="new-game-mission-desc">{mission.shortDesc}</div>
              </div>
              <div className="new-game-mission-progress" style={{color: mission.progress === '100%' ? '#4CAF50' : '#fff'}}>
                {mission.progress}
              </div>
            </div>
          ))}
        </div>

        {/* Right Panel: Mission Details */}
        <div className="new-game-right">
          <img src={selectedMission.img} alt="Background" className="new-game-right-bg" />
          <div className="new-game-right-content">
            <div className="new-game-right-subtitle">{selectedMission.subtitle}</div>
            <div className="new-game-right-title">{selectedMission.title.toLowerCase()}</div>
            <div className="new-game-right-desc" style={{whiteSpace: 'pre-line'}}>
              {selectedMission.longDesc}
            </div>
            
            <div style={{marginTop: 'auto', alignSelf: 'flex-end', color: '#c0b283', fontSize: '18px', fontFamily: 'Arial', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px'}}>
               <span style={{color: '#c0b283', border: '2px solid #c0b283', padding: '2px 8px', borderRadius: '4px'}}>ENTER</span> START MISSION
            </div>
          </div>
        </div>

      </div>

      <div className="new-game-footer">
        <div><span style={{color: '#ffaa00', border: '1px solid #ffaa00', padding: '2px 8px', borderRadius: '4px', marginRight: '5px'}}>ESC</span> RETURN TO MENU</div>
      </div>
      
    </div>
  );
}
