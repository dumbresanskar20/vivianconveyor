// Centralized Color Configuration
// Change these values to instantly update the entire site's color scheme

export const colorThemes = {
  // Dark Theme
  dark: {
    name: 'Dark Theme',
    
    // Primary color - Red (#E93535)
    primary: {
      hue: 0,
      saturation: 78,
      lightness: 56,
      glow: 70
    },
    
    // Secondary color - White for text
    secondary: {
      hue: 0,
      saturation: 0,
      lightness: 98
    },
    
    // White accent color
    accent: {
      hue: 0,
      saturation: 0,
      lightness: 98
    },
    
    // Background shades
    bg1: { hue: 0, saturation: 0, lightness: 6 },   // #0f0f0f - Darkest
    bg2: { hue: 0, saturation: 0, lightness: 16 },  // #292929 - Medium
    bg3: { hue: 0, saturation: 0, lightness: 28 },  // #474747 - Lightest
    
    // Legacy mappings for compatibility
    background: {
      dark: { hue: 0, saturation: 0, lightness: 6 },   // bg1
      medium: { hue: 0, saturation: 0, lightness: 16 }, // bg2
      light: { hue: 0, saturation: 0, lightness: 28 }   // bg3
    },
    foreground: {
      primary: { hue: 0, saturation: 0, lightness: 98 }, // White text
      secondary: { hue: 0, saturation: 0, lightness: 75 },
      muted: { hue: 0, saturation: 0, lightness: 50 }
    },
    border: {
      default: { hue: 0, saturation: 0, lightness: 20 },
      light: { hue: 0, saturation: 0, lightness: 30 }
    },
    fonts: {
      primary: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif',
      mono: 'JetBrains Mono, Consolas, monospace'
    }
  },

  // Light Theme
  light: {
    name: 'Light Theme',
    
    // Primary color - Yellow (rgb(245, 203, 50))
    accent: {
      hue: 45,
      saturation: 91,
      lightness: 58,
      glow: 65
    },
    
    // hsl(223 84% 30%)
    // Secondary color - Black for general text
    secondary: {
      hue: 0,
      saturation: 0,
      lightness: 15
    },
    
    // Blue primary color - hsl(223 84% 30%)
    primary: {
      hue: 223,
      saturation: 84,
      lightness: 30,
      glow: 35
    },
    
    // Background shades (light)
    bg1: { hue: 0, saturation: 0, lightness: 98 },  // #fafafa - Lightest
    bg2: { hue: 0, saturation: 0, lightness: 95 },  // #f2f2f2 - Medium
    bg3: { hue: 0, saturation: 0, lightness: 90 },  // #e6e6e6 - Darker
    
    // Legacy mappings for compatibility
    background: {
      dark: { hue: 0, saturation: 0, lightness: 98 },  // bg1
      medium: { hue: 0, saturation: 0, lightness: 95 }, // bg2
      light: { hue: 0, saturation: 0, lightness: 90 }   // bg3
    },
    foreground: {
      primary: { hue: 0, saturation: 0, lightness: 5 }, // Black text
      secondary: { hue: 0, saturation: 0, lightness: 30 },
      muted: { hue: 0, saturation: 0, lightness: 50 }
    },
    border: {
      default: { hue: 0, saturation: 0, lightness: 80 },
      light: { hue: 0, saturation: 0, lightness: 85 }
    },
    fonts: {
      primary: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif',
      mono: 'JetBrains Mono, Consolas, monospace'
    }
  }
};

// Current active theme - Change this to switch themes
export const ACTIVE_THEME = 'light';

// Helper function to get current theme
export const getCurrentTheme = () => colorThemes[ACTIVE_THEME];

// Helper function to convert HSL object to CSS HSL string
export const hslToString = (hsl) => `${hsl.hue} ${hsl.saturation}% ${hsl.lightness}%`;

// Helper function to generate CSS variables from theme
export const generateCSSVariables = (theme) => {
  const t = colorThemes[theme];
  if (!t) {
    console.error(`Theme "${theme}" not found in colorThemes`);
    return {};
  }
  return {
    // Primary color (Yellow in light theme, Red in dark theme)
    '--primary': hslToString(t.primary),
    '--primary-glow': `${t.primary.hue} ${t.primary.saturation}% ${t.primary.glow}%`,
    '--primary-foreground': '0 0% 100%',

    // Secondary color (Black in light theme, White in dark theme)
    '--secondary': hslToString(t.secondary),
    '--secondary-foreground': hslToString(t.secondary),

    // Background shades
    '--bg1': hslToString(t.bg1), // Light: #fafafa, Dark: #0f0f0f
    '--bg2': hslToString(t.bg2), // Light: #f2f2f2, Dark: #292929  
    '--bg3': hslToString(t.bg3), // Light: #e6e6e6, Dark: #474747

    // Legacy background mappings
    '--background': hslToString(t.bg1),     // Darkest background
    '--card': hslToString(t.bg2),           // Medium background
    '--muted': hslToString(t.bg3),          // Lightest background
    '--popover': hslToString(t.bg1),

    // Text colors
    '--foreground': hslToString(t.secondary),           // Black in light, White in dark
    '--card-foreground': hslToString(t.secondary),
    '--muted-foreground': hslToString(t.foreground.muted),
    '--popover-foreground': hslToString(t.secondary),

    // Border colors
    '--border': hslToString(t.border.default),
    '--input': hslToString(t.bg3),
    '--ring': hslToString(t.primary),

    // Accent/Tertiary (blue in light theme, primary in dark theme)
    '--accent': hslToString(t.accent || t.primary),
    '--accent-foreground': theme === 'light' ? '0 0% 100%' : '0 0% 100%',

    // Destructive (keep red for errors)
    '--destructive': '0 84.2% 60.2%',
    '--destructive-foreground': '0 0% 98%',

    // Gradients
    '--gradient-primary': `linear-gradient(135deg, hsl(${hslToString(t.primary)}), hsl(${t.primary.hue} ${t.primary.saturation}% ${t.primary.glow}%))`,
    '--gradient-dark': `linear-gradient(180deg, hsl(${hslToString(t.bg1)}), hsl(${t.bg1.hue} ${t.bg1.saturation}% ${Math.max(t.bg1.lightness - 2, 0)}%))`,
    '--gradient-accent': `linear-gradient(90deg, hsl(${hslToString(t.primary)}), hsl(${t.primary.hue} ${t.primary.saturation}% ${t.primary.glow}%))`
  };
};

// Export specific colors for JavaScript usage
export const colors = {
  primary: `hsl(${hslToString(getCurrentTheme().primary)})`,
  primaryGlow: `hsl(${getCurrentTheme().primary.hue} ${getCurrentTheme().primary.saturation}% ${getCurrentTheme().primary.glow}%)`,
  secondary: `hsl(${hslToString(getCurrentTheme().secondary)})`,
  bg1: `hsl(${hslToString(getCurrentTheme().bg1)})`,
  bg2: `hsl(${hslToString(getCurrentTheme().bg2)})`,
  bg3: `hsl(${hslToString(getCurrentTheme().bg3)})`,
  background: {
    dark: `hsl(${hslToString(getCurrentTheme().background.dark)})`,
    medium: `hsl(${hslToString(getCurrentTheme().background.medium)})`,
    light: `hsl(${hslToString(getCurrentTheme().background.light)})`
  },
  foreground: {
    primary: `hsl(${hslToString(getCurrentTheme().foreground.primary)})`,
    secondary: `hsl(${hslToString(getCurrentTheme().foreground.secondary)})`,
    muted: `hsl(${hslToString(getCurrentTheme().foreground.muted)})`
  }
};
