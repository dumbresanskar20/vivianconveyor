import { colorThemes, generateCSSVariables, ACTIVE_THEME } from '../config/colors.js';

/**
 * Theme Manager Utility
 * Handles dynamic theme switching and CSS variable updates
 */
class ThemeManager {
  constructor() {
    this.currentTheme = ACTIVE_THEME;
    this.init();
  }

  /**
   * Initialize theme manager
   */
  init() {
    // Ensure DOM is ready before applying theme
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.applyTheme(this.currentTheme);
      });
    } else {
      this.applyTheme(this.currentTheme);
    }
  }

  /**
   * Apply a theme to the document
   * @param {string} themeName - Name of the theme to apply
   */
  applyTheme(themeName) {
    if (!colorThemes[themeName]) {
      console.warn(`Theme "${themeName}" not found. Using default theme.`);
      themeName = 'vivian';
    }

    console.log(`Applying theme: ${themeName}`);
    const cssVariables = generateCSSVariables(themeName);
    
    // Apply CSS variables to root element
    Object.entries(cssVariables).forEach(([property, value]) => {
      document.documentElement.style.setProperty(property, value);
      console.log(`Set ${property}: ${value}`);
    });

    // Apply font variables
    const theme = colorThemes[themeName];
    if (theme.fonts) {
      document.documentElement.style.setProperty('--font-primary', theme.fonts.primary);
      document.documentElement.style.setProperty('--font-heading', theme.fonts.heading);
      document.documentElement.style.setProperty('--font-mono', theme.fonts.mono);
    }

    this.currentTheme = themeName;
    
    // Store theme preference in localStorage
    localStorage.setItem('selectedTheme', themeName);
    
    // Dispatch custom event for components that need to react to theme changes
    window.dispatchEvent(new CustomEvent('themeChanged', { 
      detail: { theme: themeName, colors: colorThemes[themeName] }
    }));
    
    console.log(`Theme ${themeName} applied successfully`);
  }

  /**
   * Get current theme name
   * @returns {string} Current theme name
   */
  getCurrentTheme() {
    return this.currentTheme;
  }

  /**
   * Get current theme colors
   * @returns {object} Current theme color configuration
   */
  getCurrentColors() {
    return colorThemes[this.currentTheme];
  }

  /**
   * Get all available themes
   * @returns {object} All available themes
   */
  getAvailableThemes() {
    return Object.keys(colorThemes).map(key => ({
      key,
      name: colorThemes[key].name
    }));
  }

  /**
   * Load theme from localStorage or use default
   */
  loadSavedTheme() {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme && colorThemes[savedTheme]) {
      this.applyTheme(savedTheme);
    }
  }

  /**
   * Get CSS variable value for a specific color
   * @param {string} colorName - Name of the CSS variable (without --)
   * @returns {string} CSS variable value
   */
  getCSSVariable(colorName) {
    return getComputedStyle(document.documentElement)
      .getPropertyValue(`--${colorName}`)
      .trim();
  }

  /**
   * Update a specific color in the current theme
   * @param {string} colorPath - Path to the color (e.g., 'primary.hue')
   * @param {number} value - New value
   */
  updateColor(colorPath, value) {
    const pathArray = colorPath.split('.');
    const theme = colorThemes[this.currentTheme];
    
    // Navigate to the color property
    let colorObj = theme;
    for (let i = 0; i < pathArray.length - 1; i++) {
      colorObj = colorObj[pathArray[i]];
    }
    
    // Update the value
    colorObj[pathArray[pathArray.length - 1]] = value;
    
    // Reapply the theme
    this.applyTheme(this.currentTheme);
  }

  /**
   * Create a custom theme based on the current theme
   * @param {string} themeName - Name for the new theme
   * @param {object} colorOverrides - Color overrides
   */
  createCustomTheme(themeName, colorOverrides = {}) {
    const baseTheme = { ...colorThemes[this.currentTheme] };
    const customTheme = this.deepMerge(baseTheme, colorOverrides);
    
    colorThemes[themeName] = customTheme;
    return themeName;
  }

  /**
   * Deep merge utility for theme creation
   * @param {object} target - Target object
   * @param {object} source - Source object
   * @returns {object} Merged object
   */
  deepMerge(target, source) {
    const result = { ...target };
    
    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = this.deepMerge(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    
    return result;
  }
}

// Create singleton instance
const themeManager = new ThemeManager();

export default themeManager;

// Export individual functions for convenience
export const {
  applyTheme,
  getCurrentTheme,
  getCurrentColors,
  getAvailableThemes,
  loadSavedTheme,
  getCSSVariable,
  updateColor,
  createCustomTheme
} = themeManager;
