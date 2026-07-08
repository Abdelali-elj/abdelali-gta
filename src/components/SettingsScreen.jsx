import React, { useState } from 'react';

export default function SettingsScreen({ onHover, onClickSound }) {
  const [navIndex, setNavIndex] = useState(1);
  const navItems = ['GAMEPLAY', 'GRAPHICS', 'AUDIO', 'CONTROLS', 'LANGUAGE', 'ABOUT'];
  
  const [settings, setSettings] = useState({
    resolution: 1, 
    fullscreen: true,
    scanlines: true,
    crtEffect: 75,
    motionBlur: true,
    colorGrade: 0, 
    invertLook: false,
    vibration: true,
    autoAim: true,
    sensitivity: 50,
    subtitles: true,
    radarMode: 0,
    hudMode: true,
    autoSave: true,
    sfxVolume: 80,
    musicVolume: 50,
    radioStation: 0,
    language: 0
  });

  const resolutions = ['1280 x 720', '1920 x 1080', '2560 x 1440'];
  const colors = ['GTA CLASSIC', 'MODERN', 'VINTAGE'];
  const radarModes = ['MAP & BLIPS', 'BLIPS ONLY', 'OFF'];
  const radioStations = ['RADIO LOS SANTOS', 'K-DST', 'K-ROSE', 'PLAYBACK FM', 'RADIO X', 'OFF'];
  const languages = ['ENGLISH', 'FRANÇAIS', 'ESPAÑOL', 'DEUTSCH', 'ITALIANO'];

  const toggleSetting = (key) => {
    onClickSound();
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const cycleSetting = (key, optionsArray) => {
    onClickSound();
    setSettings(prev => ({ ...prev, [key]: (prev[key] + 1) % optionsArray.length }));
  };

  const adjustSlider = (key, amount) => {
    onClickSound();
    setSettings(prev => {
      let val = prev[key] + amount;
      if (val < 0) val = 0;
      if (val > 100) val = 100;
      return { ...prev, [key]: val };
    });
  };

  const resetDefaults = () => {
    onClickSound();
    setSettings({
      resolution: 1,
      fullscreen: true,
      scanlines: true,
      crtEffect: 75,
      motionBlur: true,
      colorGrade: 0,
      invertLook: false,
      vibration: true,
      autoAim: true,
      sensitivity: 50,
      subtitles: true,
      radarMode: 0,
      hudMode: true,
      autoSave: true,
      sfxVolume: 80,
      musicVolume: 50,
      radioStation: 0,
      language: 0
    });
  };

  return (
    <div className="projects-bg scan-lines" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10 }}>
      <div className="settings-container">
        
        {/* Left Nav */}
        <div className="settings-left-nav">
          <div style={{color: '#c0b283', fontSize: '38px', fontFamily: 'Pricedown Bl', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px', textShadow: '2px 2px 0 #000'}}>
             <span style={{fontSize: '30px'}}>⚙️</span> SETTINGS
          </div>
          {navItems.map((item, idx) => (
            <div 
              key={idx}
              className={`settings-nav-item ${navIndex === idx ? 'selected' : ''}`}
              onMouseEnter={() => {
                if (navIndex !== idx) {
                  onHover();
                  setNavIndex(idx);
                }
              }}
              onClick={onClickSound}
            >
              {item}
            </div>
          ))}
          
          <div className="settings-footer">
            <span style={{color: '#fff'}}><span style={{color: '#ffaa00', border: '1px solid #ffaa00', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', marginRight: '5px'}}>ESC</span> BACK</span>
          </div>
        </div>

        {/* Right Panel */}
        <div className="settings-right-panel">
          <div className="settings-right-header">
            {navItems[navIndex]}
          </div>

          {navIndex === 0 ? (
            <>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('subtitles')}>
                <span className="settings-label">SUBTITLES</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.subtitles ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => cycleSetting('radarMode', radarModes)}>
                <span className="settings-label">RADAR MODE</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>&lt; &nbsp; {radarModes[settings.radarMode]} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('hudMode')}>
                <span className="settings-label">HUD MODE</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.hudMode ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('autoSave')}>
                <span className="settings-label">AUTO SAVE</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.autoSave ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
            </>
          ) : navIndex === 1 ? (
            <>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => cycleSetting('resolution', resolutions)}>
                <span className="settings-label">RESOLUTION</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>&lt; &nbsp; {resolutions[settings.resolution]} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('fullscreen')}>
                <span className="settings-label">FULLSCREEN</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.fullscreen ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('scanlines')}>
                <span className="settings-label">SCANLINES</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.scanlines ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover}>
                <span className="settings-label">CRT EFFECT</span>
                <span className="settings-value">
                  <span style={{cursor: 'pointer', marginRight: '10px'}} onClick={() => adjustSlider('crtEffect', -5)}>&lt;</span>
                  <div className="settings-slider-container">
                    <div className="settings-slider-track">
                      <div className="settings-slider-fill" style={{width: `${settings.crtEffect}%`}}></div>
                      <div className="settings-slider-thumb" style={{left: `${settings.crtEffect}%`}}></div>
                    </div>
                    <span style={{width: '35px'}}>{settings.crtEffect}%</span>
                  </div>
                  <span style={{cursor: 'pointer', marginLeft: '10px'}} onClick={() => adjustSlider('crtEffect', 5)}>&gt;</span>
                </span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('motionBlur')}>
                <span className="settings-label">MOTION BLUR</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.motionBlur ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => cycleSetting('colorGrade', colors)}>
                <span className="settings-label">COLOR GRADE</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>&lt; &nbsp; {colors[settings.colorGrade]} &nbsp; &gt;</span>
              </div>
            </>
          ) : navIndex === 2 ? (
            <>
              <div className="settings-row" onMouseEnter={onHover}>
                <span className="settings-label">SFX VOLUME</span>
                <span className="settings-value">
                  <span style={{cursor: 'pointer', marginRight: '10px'}} onClick={() => adjustSlider('sfxVolume', -5)}>&lt;</span>
                  <div className="settings-slider-container">
                    <div className="settings-slider-track">
                      <div className="settings-slider-fill" style={{width: `${settings.sfxVolume}%`}}></div>
                      <div className="settings-slider-thumb" style={{left: `${settings.sfxVolume}%`}}></div>
                    </div>
                    <span style={{width: '35px'}}>{settings.sfxVolume}%</span>
                  </div>
                  <span style={{cursor: 'pointer', marginLeft: '10px'}} onClick={() => adjustSlider('sfxVolume', 5)}>&gt;</span>
                </span>
              </div>
              <div className="settings-row" onMouseEnter={onHover}>
                <span className="settings-label">MUSIC VOLUME</span>
                <span className="settings-value">
                  <span style={{cursor: 'pointer', marginRight: '10px'}} onClick={() => adjustSlider('musicVolume', -5)}>&lt;</span>
                  <div className="settings-slider-container">
                    <div className="settings-slider-track">
                      <div className="settings-slider-fill" style={{width: `${settings.musicVolume}%`}}></div>
                      <div className="settings-slider-thumb" style={{left: `${settings.musicVolume}%`}}></div>
                    </div>
                    <span style={{width: '35px'}}>{settings.musicVolume}%</span>
                  </div>
                  <span style={{cursor: 'pointer', marginLeft: '10px'}} onClick={() => adjustSlider('musicVolume', 5)}>&gt;</span>
                </span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => cycleSetting('radioStation', radioStations)}>
                <span className="settings-label">RADIO STATION</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>&lt; &nbsp; {radioStations[settings.radioStation]} &nbsp; &gt;</span>
              </div>
            </>
          ) : navIndex === 3 ? (
            <>
              <div className="settings-row" onMouseEnter={onHover}>
                <span className="settings-label">LOOK SENSITIVITY</span>
                <span className="settings-value">
                  <span style={{cursor: 'pointer', marginRight: '10px'}} onClick={() => adjustSlider('sensitivity', -5)}>&lt;</span>
                  <div className="settings-slider-container">
                    <div className="settings-slider-track">
                      <div className="settings-slider-fill" style={{width: `${settings.sensitivity}%`}}></div>
                      <div className="settings-slider-thumb" style={{left: `${settings.sensitivity}%`}}></div>
                    </div>
                    <span style={{width: '35px'}}>{settings.sensitivity}%</span>
                  </div>
                  <span style={{cursor: 'pointer', marginLeft: '10px'}} onClick={() => adjustSlider('sensitivity', 5)}>&gt;</span>
                </span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('invertLook')}>
                <span className="settings-label">INVERT LOOK</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.invertLook ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('autoAim')}>
                <span className="settings-label">AUTO AIM</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.autoAim ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => toggleSetting('vibration')}>
                <span className="settings-label">VIBRATION</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>{settings.vibration ? 'ON' : 'OFF'} &nbsp; &gt;</span>
              </div>
            </>
          ) : navIndex === 4 ? (
            <>
              <div className="settings-row" onMouseEnter={onHover} onClick={() => cycleSetting('language', languages)}>
                <span className="settings-label">LANGUAGE</span>
                <span className="settings-value" style={{cursor: 'pointer'}}>&lt; &nbsp; {languages[settings.language]} &nbsp; &gt;</span>
              </div>
            </>
          ) : navIndex === 5 ? (
            <div style={{color: '#c0b283', marginTop: '20px', lineHeight: '1.6'}}>
              <div style={{fontSize: '24px', fontFamily: 'Pricedown Bl', marginBottom: '10px'}}>GTA PORTFOLIO EDITION</div>
              <div>VERSION: 1.0.0</div>
              <div>DEVELOPER: ABDELALI</div>
              <div>POWERED BY: REACT & VITE</div>
              <div style={{marginTop: '20px', fontSize: '12px', color: '#888'}}>ALL RIGHTS RESERVED © 2026</div>
            </div>
          ) : (
            <div style={{color: '#aaa', fontStyle: 'italic', marginTop: '20px'}}>
              Options for {navItems[navIndex]} are currently unavailable in this build.
            </div>
          )}

          <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'flex-end'}}>
             <div style={{color: '#fff', fontSize: '14px', fontFamily: 'Arial', fontWeight: 'bold', cursor: 'pointer'}} onClick={resetDefaults} onMouseEnter={onHover}>
               <span style={{color: '#fff'}}><span style={{color: '#ffaa00', border: '1px solid #ffaa00', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', marginRight: '5px'}}>R</span> RESET TO DEFAULTS</span>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
