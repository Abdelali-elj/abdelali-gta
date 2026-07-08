import React, { useState, useEffect } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

const asciiArt = `
      :::     :::::::::: ::::::::  
     :+: :+:   :+:    :+: :+:    :+: 
    +:+   +:+  +:+    +:+ +:+        
   +#++:++#++: +#++:++#+  +#++:++#++ 
   +#+     +#+ +#+               +#+ 
   #+#     #+# #+#        #+#    #+# 
   ###     ### ###         ########  

 >> SECURE UPLINK ESTABLISHED
 >> TARGET: THE BOSS
`;

export default function ContactScreen({ onNextMission, onClickSound }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const { displayedText } = useTypewriter(asciiArt, 10);

  const handleSend = () => {
    onClickSound();
    if (name && email && message) {
      setSent(true);
      setTimeout(() => {
        if (onNextMission) onNextMission();
      }, 3000);
    } else {
      alert('ERROR: Missing parameters for uplink.');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') handleSend();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [name, email, message, onNextMission, onClickSound]);

  return (
    <div className="game-screen rpg-dashboard scan-lines hacker-theme">
      <h2 className="screen-title rpg-title hacker-title">MISSION 4 : CONTACT THE BOSS</h2>
      
      <div className="rpg-grid">
        {/* Column 1: Server Status */}
        <div className="rpg-col">
          <div className="rpg-panel terminal-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
             <pre className="ascii-art">{displayedText}<span className="cursor-blink">_</span></pre>
             <div className="uplink-status" style={{ marginTop: 'auto' }}>
               <p className="blinking-text">{'>'} ENCRYPTION: 256-BIT AES</p>
               <p>{'>'} ROUTING: PROXY_BOUNCE_7</p>
               <p>{'>'} FIREWALL: BYPASSED</p>
               <p>{'>'} STATUS: <span style={{color: '#fff', background: '#0f0', padding: '0 5px'}}>READY</span></p>
             </div>
          </div>
        </div>

        {/* Column 2: The Terminal Form */}
        <div className="rpg-col" style={{ flex: 1.5 }}>
          <div className="rpg-panel terminal-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="terminal-header">
              <span>root@portfolio:~/send_message</span>
            </div>
            <div className="terminal-body" style={{ flexGrow: 1, position: 'relative' }}>
              {!sent ? (
                <div className="contact-form hacker-form">
                  <div className="form-group">
                    <label>{'>'} IDENTIFIER [Name]:</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      className="hacker-input"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>{'>'} RETURN NODE [Email]:</label>
                    <input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className="hacker-input"
                      placeholder="e.g. john@matrix.com"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>{'>'} PAYLOAD [Message]:</label>
                    <textarea 
                      value={message} 
                      onChange={(e) => setMessage(e.target.value)}
                      className="hacker-input"
                      placeholder="Enter encrypted message here..."
                      rows="6"
                    />
                  </div>
                  
                  <div style={{ textAlign: 'right', marginTop: '20px' }}>
                    <button className="hacker-btn" onClick={handleSend}>
                      [ SUBMIT ]
                    </button>
                  </div>
                </div>
              ) : (
                <div className="success-msg hacker-success">
                  <h3 className="glitch-text" style={{ fontSize: '30px' }}>ALL MISSIONS COMPLETED!</h3>
                  <p>Check our LOAD GAMES...</p>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill uploading" style={{ animationDuration: '3s' }}></div>
                  </div>
                  <p className="blinking-text">Routing to Home...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
