import { useState, useRef, useEffect } from 'react';
import './index.css';
import './rpg.css';

import MainMenu from './components/MainMenu';
import LoadingScreen from './components/LoadingScreen';
import AboutScreen from './components/AboutScreen';
import SkillsScreen from './components/SkillsScreen';
import ExperienceScreen from './components/ExperienceScreen';
import ContactScreen from './components/ContactScreen';
import ProjectsScreen from './components/ProjectsScreen';
import SettingsScreen from './components/SettingsScreen';
import CreditsScreen from './components/CreditsScreen';
import FooterControls from './components/FooterControls';
import MissionPassedScreen from './components/MissionPassedScreen';
import NewGameScreen from './components/NewGameScreen';

// Load sounds locally using .bin extension
const clickAudio = new Audio('/click.bin');
clickAudio.volume = 0.8;
clickAudio.preload = 'auto';

const introAudio = new Audio('/gta-sa-intro-synth-lead.bin');
introAudio.volume = 0.5;
introAudio.preload = 'auto';

function App() {
  const [screen, setScreen] = useState('INTRO'); 
  const [targetScreen, setTargetScreen] = useState(null);
  const [loadingText, setLoadingText] = useState("Loading Mission...");
  const [unlockedMission, setUnlockedMission] = useState('PROJECTS');
  
  const audioCtxRef = useRef(null);

  const handleEnter = () => {
    clickAudio.play().then(() => {
      clickAudio.pause();
      clickAudio.currentTime = 0;
    }).catch(() => {});
    
    introAudio.currentTime = 0;
    introAudio.play().catch(() => {});
    setTimeout(() => introAudio.pause(), 5000);

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtxRef.current = new AudioContext();

    setScreen('MAIN_MENU');
  };

  const playHoverSound = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    osc1.type = 'square';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(300, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
    osc2.frequency.setValueAtTime(150, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(filter);
    filter.connect(ctx.destination);
    
    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.15);
    osc2.stop(ctx.currentTime + 0.15);
  };

  const playClickSound = () => {
    clickAudio.currentTime = 0;
    clickAudio.play().catch(() => {});
  };

  const navigateTo = (nextScreen, text = "Loading Mission...", unlockText = null) => {
    setLoadingText(text);
    if (unlockText) setUnlockedMission(unlockText);
    setTargetScreen(nextScreen);
    setScreen('LOADING');
    
    setTimeout(() => {
      setScreen(nextScreen);
      setTargetScreen(null);
    }, 2000);
  };

  const handleMainMenuSelect = (selectedScreen) => {
    if (selectedScreen === 'ABOUT') {
      navigateTo('NEW_GAME');
    } else if (selectedScreen === 'EXIT') {
      window.close(); // Attempt to close, or we can just go back to INTRO
      setScreen('INTRO');
    } else {
      navigateTo(selectedScreen);
    }
  };

  const triggerMissionPassed = (nextMissionTarget, unlockText) => {
    setUnlockedMission(unlockText);
    setTargetScreen(nextMissionTarget);
    setScreen('MISSION_PASSED');
  };

  const handleMissionPassedComplete = () => {
    // Return to the Hub after a mission is passed!
    navigateTo('NEW_GAME');
  };

  const goBack = () => {
    if (!['MAIN_MENU', 'INTRO', 'LOADING', 'MISSION_PASSED'].includes(screen)) {
      playClickSound();
      setScreen('MAIN_MENU');
    }
  };

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (e.key === 'Escape') goBack();
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [screen]);

  const getBackgroundImage = () => {
    if (screen === 'ABOUT') return 'url("/pp1.jpeg")';
    if (screen === 'MISSION_2') return 'url("/pp2.jpeg")';
    if (screen === 'MISSION_3') return 'url("/pp3.jpeg")';
    return 'url("/home pc.jpeg")';
  };

  return (
    <div className="home-container" style={{ backgroundImage: getBackgroundImage() }}>
      {screen === 'INTRO' && (
        <div className="enter-overlay" onClick={handleEnter}>
          <h2 className="enter-text">CLICK TO ENTER</h2>
        </div>
      )}
      
      {screen === 'LOADING' && (
        <LoadingScreen text={loadingText} />
      )}

      <div className="right-content" style={{ opacity: (screen !== 'INTRO' && screen !== 'LOADING') ? 1 : 0, transition: 'opacity 0.5s ease', width: '100%', height: '100%', left: 0, right: 0 }}>
        
        {screen === 'MAIN_MENU' && (
          <div className="main-menu-layout">
            <div className="logo-wrapper">
              <h1 className="title-abdo">abdo's</h1>
              <h1 className="title-portfolio">PORTFOLIO</h1>
            </div>
            <MainMenu onSelect={handleMainMenuSelect} onHover={playHoverSound} onClickSound={playClickSound} />
          </div>
        )}

        {/* Campaign Missions */}
        {screen === 'ABOUT' && (
          <AboutScreen onHover={playHoverSound} onClickSound={playClickSound} onNextMission={() => triggerMissionPassed('MISSION_2', 'SKILLS & ARSENAL')} />
        )}
        {screen === 'MISSION_2' && (
          <SkillsScreen onHover={playHoverSound} onClickSound={playClickSound} onNextMission={() => triggerMissionPassed('MISSION_3', 'EXPERIENCE & EDUCATION')} />
        )}
        {screen === 'MISSION_3' && (
          <ExperienceScreen onHover={playHoverSound} onClickSound={playClickSound} onNextMission={() => triggerMissionPassed('MISSION_4', 'CONTACT THE BOSS')} />
        )}
        {screen === 'MISSION_4' && (
          <ContactScreen onHover={playHoverSound} onClickSound={playClickSound} onNextMission={() => navigateTo('MAIN_MENU')} />
        )}
        
        {screen === 'MISSION_PASSED' && (
          <MissionPassedScreen onComplete={handleMissionPassedComplete} unlockedMission={unlockedMission} />
    0    )}

        {/* Hub Screens */}
        {screen === 'NEW_GAME' && <NewGameScreen onSelect={(nextScreen, unlockText) => navigateTo(nextScreen, 'LOADING MISSION...', unlockText)} onHover={playHoverSound} onClickSound={playClickSound} />}

        {/* Standard Screens */}
        {screen === 'PROJECTS' && <ProjectsScreen onHover={playHoverSound} onClickSound={playClickSound} />}
        {screen === 'SETTINGS' && <SettingsScreen onHover={playHoverSound} onClickSound={playClickSound} />}
        {screen === 'CREDITS' && <CreditsScreen />}
        
        {!['INTRO', 'LOADING', 'MISSION_PASSED'].includes(screen) && (
          <FooterControls />
        )}
      </div>
    </div>
  )
}

export default App;
