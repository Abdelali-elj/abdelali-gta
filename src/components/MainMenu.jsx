import React from 'react';
import { useKeyboardNav } from '../hooks/useKeyboardNav';

const menuItems = [
  { id: 'ABOUT', label: 'NEW GAME' },
  { id: 'PROJECTS', label: 'LOAD GAME' },
  { id: 'SETTINGS', label: 'SETTINGS' },
  { id: 'CREDITS', label: 'CREDITS' },
  { id: 'EXIT', label: 'EXIT' }
];

export default function MainMenu({ onSelect, onHover, onClickSound }) {
  const handleEnter = (index) => {
    onClickSound();
    onSelect(menuItems[index].id);
  };

  const { selectedIndex, setSelectedIndex } = useKeyboardNav(
    menuItems.length,
    handleEnter,
    null,
    onHover
  );

  return (
    <div className="menu-wrapper">
      <nav className="menu">
        <ul>
          {menuItems.map((item, index) => (
            <li key={item.id} 
                className={selectedIndex === index ? 'selected-row' : ''}
                onMouseEnter={() => {
                  if (selectedIndex !== index) {
                    onHover();
                    setSelectedIndex(index);
                  }
                }}
                onClick={() => handleEnter(index)}>
              <span className={`menu-cursor ${selectedIndex === index ? 'active' : ''}`}>&#x2316;</span>
              <a href={`#${item.id.toLowerCase()}`} onClick={(e) => e.preventDefault()} className={selectedIndex === index ? 'selected' : ''}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
