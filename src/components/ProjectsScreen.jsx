import React, { useState, useEffect } from 'react';
import { useKeyboardNav } from '../hooks/useKeyboardNav';

const getTechIcon = (techName) => {
  const icons = {
    'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    'Tailwind': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    'Laravel': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
    'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    'Socket.io': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg',
    'Vue.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg',
    'Firebase': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg'
  };
  return icons[techName] || '';
};

const projects = [
  { 
    id: 'SAVE FILE 01', 
    name: 'BAZAAR — ONLINE STORE', 
    date: '26/06/2026  14:30',
    progress: '100%', 
    desc: 'CHALLENGE: Build a full-featured e-commerce platform with smooth navigation, product management, and an optimized purchase journey for a Moroccan brand.\n\nSOLUTION: Developed a modern React e-commerce app with dynamic collections, cart system, and a seamless checkout flow deployed on Vercel.',
    tech: ['React', 'Tailwind', 'JavaScript'],
    thumb: '/proj_bazaar.png',
    link: 'https://bazaar-dun.vercel.app/'
  },
  { 
    id: 'SAVE FILE 03', 
    name: 'MOROVISTA — WEB PLATFORM', 
    date: '20/06/2026  11:20',
    progress: '100%', 
    desc: 'CHALLENGE: Create a modern web platform for Morovista providing a seamless user experience and optimal presentation of their services.\n\nSOLUTION: Developed a high-performance website with a polished design and intuitive navigation, perfectly tailored to user expectations.',
    tech: ['React', 'Tailwind'],
    thumb: '/moro.png',
    link: 'https://morovista.pages.dev/'
  },
  { 
    id: 'SAVE FILE 05', 
    name: 'VITAPLEX — PROTEIN', 
    date: '15/06/2026  16:20',
    progress: '100%', 
    desc: 'CHALLENGE: Launch a high-energy brand identity for a new protein supplement line and generate a wave of initial sales.\n\nSOLUTION: Crafted a bold, energetic landing page with power-focused visuals, benefit sections, and direct purchase CTAs.',
    tech: ['React', 'Tailwind'],
    thumb: '/proj_vitaplex.png',
    link: 'https://vitaplex.pages.dev/'
  },
  { 
    id: 'SAVE FILE 06', 
    name: 'MIREL PARFUM', 
    date: '12/06/2026  10:05',
    progress: '100%', 
    desc: 'CHALLENGE: Build an aspirational digital presence for a premium perfumery that communicates exclusivity and drives in-store visits.\n\nSOLUTION: Developed a refined landing page with elegant typography, parallax effects, and a curated fragrance collection display.',
    tech: ['React', 'Tailwind', 'JavaScript'],
    thumb: '/proj_mirel.png',
    link: 'https://mirel-parfum.pages.dev/'
  },
  { 
    id: 'SAVE FILE 07', 
    name: 'LAMSSA — HOME DÉCOR', 
    date: '10/06/2026  14:50',
    progress: '100%', 
    desc: 'CHALLENGE: Capture the warmth and artisanal character of a Moroccan home décor brand and convert visitors into buyers.\n\nSOLUTION: Built a visually warm landing page with curated product showcases, lifestyle imagery, and a strong conversion-focused layout.',
    tech: ['React', 'Tailwind'],
    thumb: '/proj_lamssa.png',
    link: 'https://lamssa.pages.dev/'
  },
  { 
    id: 'SAVE FILE 09', 
    name: 'ABDELALI — PORTFOLIO', 
    date: '05/06/2026  18:15',
    progress: '100%', 
    desc: 'CHALLENGE: Design and build a standout personal portfolio that showcases development skills and attracts freelance or agency clients.\n\nSOLUTION: Developed a premium animated portfolio with GSAP scroll effects, project case studies, skills section, and multilingual support.',
    tech: ['React', 'Tailwind', 'JavaScript'],
    thumb: '/proj_portfolio.png',
    link: 'https://abdelali.pages.dev/'
  },
  { 
    id: 'SAVE FILE 10', 
    name: 'GERMAN LANGUAGE CENTER', 
    date: '01/06/2026  11:45',
    progress: '100%', 
    desc: 'CHALLENGE: Build a modern, engaging website for a language center to highlight courses, attract students, and streamline the enrollment process.\n\nSOLUTION: Developed a fast and responsive website with dynamic course displays, integrated registration forms, and an intuitive UI/UX for seamless navigation.',
    tech: ['React', 'Tailwind'],
    thumb: '/centre-langue.png',
    link: 'https://votre-centre.pages.dev/'
  }
];

export default function ProjectsScreen({ onHover, onClickSound }) {
  const [activeProj, setActiveProj] = useState(projects[1]);

  const handleEnter = (index) => {
    onClickSound();
    setActiveProj(projects[index]);
  };

  const { selectedIndex, setSelectedIndex } = useKeyboardNav(
    projects.length,
    handleEnter,
    null,
    onHover
  );

  useEffect(() => {
    setActiveProj(projects[selectedIndex]);
  }, [selectedIndex]);

  return (
    <div className="projects-bg scan-lines" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10 }}>
      <div className="split-layout-container">
        
        {/* Left Panel: Save List */}
        <div className="save-list-wrapper">
          <div className="save-list-header">
            <span style={{ fontSize: '36px', marginRight: '10px' }}>💾</span> LOAD GAME
          </div>
          <div className="save-list-panel">
            <div className="save-slots-container">
              {projects.map((proj, index) => (
                <div key={index} style={{ position: 'relative' }}>
                  {selectedIndex === index && (
                    <div className="active-arrow">▶</div>
                  )}
                  <div 
                    className={`split-save-item ${selectedIndex === index ? 'selected' : ''}`}
                    onMouseEnter={() => {
                      if (selectedIndex !== index) {
                        onHover();
                        setSelectedIndex(index);
                      }
                    }}
                    onClick={() => handleEnter(index)}
                  >
                    <div className="split-save-left">
                      <img src={proj.thumb} alt={proj.name} className="split-save-img" />
                      <div className="split-save-details">
                        <span className="split-save-id">{proj.id}</span>
                        <span className="split-save-title">{proj.name}</span>
                        <span className="split-save-date">{proj.date}</span>
                      </div>
                    </div>
                    <div className="split-save-right">
                      {proj.progress} <span style={{fontSize: '18px', color: '#888'}}>&gt;</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="save-list-footer">
              <span style={{color: '#ffaa00', border: '1px solid #ffaa00', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', marginRight: '10px'}}>ESC</span> BACK
            </div>
          </div>
        </div>

        {/* Right Panel: Case Details */}
        <div className="case-details-panel">
          <div className="case-details-header">
            <div className="case-file-num">CASE FILE #{String(projects.indexOf(activeProj) + 1).padStart(2, '0')}</div>
            <div className="case-title">{activeProj.name}</div>
          </div>
          
          <div className="case-desc">
            {activeProj.desc}
          </div>

          <div className="tech-stack-section">
            <h4>TECH STACK</h4>
            <div className="tech-icons-row">
              {activeProj.tech.map((t, i) => (
                <div key={i} className="tech-icon-item">
                  <img src={getTechIcon(t)} alt={t} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>



          <div className="case-buttons">
            <button className="case-action-btn" onMouseEnter={onHover} onClick={() => {
              onClickSound();
              if (activeProj.link) window.open(activeProj.link, '_blank');
            }}>
              <span style={{fontSize: '24px'}}>⚡</span> LIVE DEMO
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
