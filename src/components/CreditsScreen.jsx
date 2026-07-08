import React, { useState, useEffect } from 'react';

// Custom modern SVG icons
const icons = {
  gmail: <svg viewBox="0 0 24 24"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>,
  phone: <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>,
  linkedin: <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
  github: <svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>,
  cv: <svg viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>,
  portfolio: <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>,
  whatsapp: <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
  location: <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>,
  instagram: <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  tiktok: <svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.23-1 4.41-2.63 5.92-1.72 1.58-4.08 2.45-6.42 2.21-2.43-.22-4.63-1.55-5.91-3.51-1.31-2.02-1.65-4.57-1.02-6.88.66-2.4 2.37-4.43 4.67-5.34 2.1-.84 4.5-.96 6.64-.32v4.06c-1.3-.4-2.73-.41-4.01-.06-1.24.36-2.3 1.25-2.84 2.41-.53 1.13-.53 2.5 0 3.63.53 1.11 1.51 1.94 2.69 2.3 1.2.35 2.54.19 3.59-.44 1.11-.66 1.83-1.84 2-3.13.19-1.74.1-3.51.1-5.26.01-5.61.02-11.23.01-16.85z"/></svg>,
  linktree: <svg viewBox="0 0 24 24"><path d="M13.736 5.853l4.005-4.117 2.325 2.38-6.078 6.246h6.012v3.367H14.28L20.36 20l-2.325 2.38-4.005-4.116v5.88h-3.36v-5.88l-4.005 4.116L4.34 20l6.078-6.246H4v-3.367h5.72L3.642 4.116 5.967 1.736l4.005 4.117V0h3.367v5.853z"/></svg>
};

const apps = [
  { id: 'gmail', name: 'Gmail', icon: icons.gmail, link: 'mailto:elarj.ali2006@gmail.com' },
  { id: 'linkedin', name: 'LinkedIn', icon: icons.linkedin, link: 'https://www.linkedin.com/in/abdelali-elarj-8a637b390/' },
  { id: 'github', name: 'GitHub', icon: icons.github, link: 'https://github.com/Abdelali-elj/' },
  { id: 'portfolio', name: 'Portfolio', icon: icons.portfolio, link: '/' },
  { id: 'instagram', name: 'Instagram', icon: icons.instagram, link: 'https://www.instagram.com/abdo.__.elj/' },
  { id: 'tiktok', name: 'TikTok', icon: icons.tiktok, link: 'https://www.tiktok.com/@abdo._.elj' },
  { id: 'linktree', name: 'Linktree', icon: icons.linktree, link: 'https://linktr.ee/AbdelaliElarj' },
  { id: 'phone', name: 'Phone', icon: icons.phone, link: 'tel:+212644875645' },
  { id: 'whatsapp', name: 'WhatsApp', icon: icons.whatsapp, link: 'https://wa.me/212644875645' },
  { id: 'location', name: 'Location', icon: icons.location, link: 'https://maps.google.com/?q=Boufekrane,Meknes,Morocco' },
  { id: 'cv', name: 'Resume', icon: icons.cv, link: '/CV Professionnel Minimaliste Ingénieur Noir et Blanc_3.pdf', download: true }
];

export default function CreditsScreen({ onHover, onClickSound, onBack }) {
  const [particles, setParticles] = useState([]);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Generate random dust particles for atmosphere
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 4 + 1}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 15 + 10}s`
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        onClickSound();
        if (onBack) onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, onClickSound]);

  return (
    <div className="contact-device-wrapper scan-lines">
      
      {/* Background Layers */}
      <div className="contact-bg-layer"></div>
      <div className="contact-bg-gradient"></div>
      
      {/* Dust Particles */}
      <div className="contact-particles">
        {particles.map(p => (
          <div 
            key={p.id}
            className="dust-particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
              animationName: 'floatDustAnim'
            }}
          />
        ))}
      </div>

      <div className="contact-content">
        <div className="contact-inner-card">
          
          {/* Left Side: Titles */}
          <div className="contact-left">
            <h1 className="contact-title">CONTACT DEVICE</h1>
            <div className="contact-subtitle">"Stay connected with the developer."</div>
            
            <div className="contact-details">
              <div className="contact-detail-item">
                <span className="contact-detail-label">OPERATOR:</span>
                <span className="contact-detail-value">Abdelali Elarj</span>
              </div>
              <div className="contact-detail-item">
                <span className="contact-detail-label">NETWORK:</span>
                <span className="contact-detail-value">Global / Remote</span>
              </div>
              <div className="contact-detail-item">
                <span className="contact-detail-label">ENCRYPTION:</span>
                <span className="contact-detail-value">Active (256-bit)</span>
              </div>
              <div className="contact-detail-item">
                <span className="contact-detail-label">STATUS:</span>
                <span className="contact-detail-value status-online">● Online & Ready</span>
              </div>
              
              <div className="contact-brief">
                Use the interface on the right to establish a secure connection. You can send a direct ping, extract the developer's latest CV data, or browse public repositories.
              </div>
            </div>
          </div>

          {/* Right Side: Smartphone */}
          <div className="contact-right">
          <div className="smartphone-container">
            
            <div className="dynamic-island">
              <div className="island-camera"></div>
              <div className="island-sensor"></div>
            </div>

            <div className="smartphone-screen">
              <div className="phone-status-bar">
                <span>{currentTime}</span>
                <span>📶 100%</span>
              </div>
              
              <div className="phone-app-grid">
                {apps.slice(0, 7).map(app => (
                  <a 
                    key={app.id}
                    href={app.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    download={app.download ? true : undefined}
                    className="app-icon-wrapper"
                    onMouseEnter={onHover}
                    onClick={onClickSound}
                  >
                    <div className={`app-icon app-${app.id}`}>
                      {app.icon}
                    </div>
                    <span className="app-label">{app.name}</span>
                  </a>
                ))}
              </div>

              {/* Bottom Dock */}
              <div className="phone-dock">
                {apps.slice(7, 11).map(app => (
                  <a 
                    key={app.id}
                    href={app.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    download={app.download ? true : undefined}
                    className="app-icon-wrapper"
                    onMouseEnter={onHover}
                    onClick={onClickSound}
                  >
                    <div className={`app-icon app-${app.id}`}>
                      {app.icon}
                    </div>
                  </a>
                ))}
              </div>

              <div className="phone-home-indicator"></div>
            </div>
          </div>
        </div>

        </div>
      </div>
      
    </div>
  );
}
