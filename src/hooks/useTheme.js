import { useState, useEffect } from 'react';
import themeManager from '../utils/themeManager';

/**
 * Custom hook for theme management in React components
 * @returns {object} Theme utilities and current theme info
 */
export const useTheme = () => {
  const [currentTheme, setCurrentTheme] = useState(themeManager.getCurrentTheme());
  const [currentColors, setCurrentColors] = useState(themeManager.getCurrentColors());

  useEffect(() => {
    const handleThemeChange = (event) => {
      setCurrentTheme(event.detail.theme);
      setCurrentColors(event.detail.colors);
    };

    window.addEventListener('themeChanged', handleThemeChange);
    return () => window.removeEventListener('themeChanged', handleThemeChange);
  }, []);

  const switchTheme = (themeName) => {
    themeManager.applyTheme(themeName);
  };

  const getAvailableThemes = () => {
    return themeManager.getAvailableThemes();
  };

  const updateColor = (colorPath, value) => {
    themeManager.updateColor(colorPath, value);
  };

  return {
    currentTheme,
    currentColors,
    switchTheme,
    getAvailableThemes,
    updateColor,
    themeManager
  };
};
