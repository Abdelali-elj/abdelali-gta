import { useState, useEffect } from 'react';

export function useKeyboardNav(itemsCount, onEnter, onEscape, onHover) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const next = prev > 0 ? prev - 1 : itemsCount - 1;
          if (onHover) onHover();
          return next;
        });
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const next = prev < itemsCount - 1 ? prev + 1 : 0;
          if (onHover) onHover();
          return next;
        });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (onEnter) onEnter(selectedIndex);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (onEscape) onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [itemsCount, onEnter, onEscape, onHover, selectedIndex]);

  return { selectedIndex, setSelectedIndex };
}
