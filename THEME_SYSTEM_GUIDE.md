# Centralized Color Theme System

This guide explains how to use the centralized color theme system to easily change colors across the entire Vivian Conveyors website.

## Quick Start

### Changing the Entire Site's Color Scheme

1. **Open** `/src/config/colors.js`
2. **Change** the `ACTIVE_THEME` constant:
   ```javascript
   export const ACTIVE_THEME = 'blue'; // Change from 'vivian' to any available theme
   ```
3. **Save** the file - colors will update automatically!

### Available Themes

- `vivian` - Original red theme
- `blue` - Ocean blue theme  
- `green` - Forest green theme
- `purple` - Royal purple theme

## System Architecture

### Core Files

- **`/src/config/colors.js`** - Main color configuration
- **`/src/utils/themeManager.js`** - Theme switching logic
- **`/src/components/ThemeSelector.jsx`** - UI component for theme switching
- **`/src/hooks/useTheme.js`** - React hook for theme management

### How It Works

1. **Color Definitions**: All colors are defined in HSL format in `colors.js`
2. **CSS Variables**: Colors are applied as CSS custom properties
3. **Dynamic Updates**: ThemeManager updates all CSS variables when theme changes
4. **Component Integration**: Components use CSS variables automatically

## Usage Examples

### 1. Switching Themes Programmatically

```javascript
import themeManager from './utils/themeManager';

// Switch to blue theme
themeManager.applyTheme('blue');

// Get current theme
const currentTheme = themeManager.getCurrentTheme();
```

### 2. Using the React Hook

```javascript
import { useTheme } from './hooks/useTheme';

function MyComponent() {
  const { currentTheme, switchTheme, currentColors } = useTheme();
  
  return (
    <div>
      <p>Current theme: {currentTheme}</p>
      <button onClick={() => switchTheme('blue')}>
        Switch to Blue
      </button>
    </div>
  );
}
```

### 3. Adding Theme Selector to Any Component

```javascript
import ThemeSelector from './components/ThemeSelector';

function MyPage() {
  return (
    <div>
      <ThemeSelector />
      {/* Your content */}
    </div>
  );
}
```

## Creating Custom Themes

### 1. Add New Theme to colors.js

```javascript
export const colorThemes = {
  // ... existing themes
  
  myCustomTheme: {
    name: 'My Custom Theme',
    primary: {
      hue: 280,        // Purple hue
      saturation: 80,  // High saturation
      lightness: 50,   // Medium lightness
      glow: 60        // Lighter version for glows
    },
    secondary: {
      hue: 280,
      saturation: 20,
      lightness: 25
    },
    // ... other color definitions
  }
};
```

### 2. Use the New Theme

```javascript
export const ACTIVE_THEME = 'myCustomTheme';
```

## Color Structure

Each theme has the following structure:

```javascript
{
  name: 'Theme Display Name',
  primary: { hue, saturation, lightness, glow },
  secondary: { hue, saturation, lightness },
  tertiary: { hue, saturation, lightness },
  background: {
    dark: { hue, saturation, lightness },
    medium: { hue, saturation, lightness },
    light: { hue, saturation, lightness }
  },
  foreground: {
    primary: { hue, saturation, lightness },
    secondary: { hue, saturation, lightness },
    muted: { hue, saturation, lightness }
  },
  border: {
    default: { hue, saturation, lightness },
    light: { hue, saturation, lightness }
  }
}
```

## CSS Variables Generated

The system automatically generates these CSS variables:

- `--primary` - Main brand color
- `--primary-glow` - Lighter version of primary
- `--secondary` - Secondary color
- `--accent` - Tertiary/accent color
- `--background` - Main background
- `--card` - Card backgrounds
- `--foreground` - Text colors
- `--border` - Border colors
- And many more...

## Best Practices

### 1. Use CSS Variables in Components

```css
.my-component {
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  border: 1px solid hsl(var(--border));
}
```

### 2. Avoid Hardcoded Colors

❌ **Don't do this:**
```css
.button {
  background: #ef4444; /* Hardcoded red */
}
```

✅ **Do this instead:**
```css
.button {
  background: hsl(var(--primary));
}
```

### 3. Use Tailwind Classes

Most Tailwind classes automatically use the CSS variables:
```jsx
<div className="bg-primary text-primary-foreground border border-border">
  Content
</div>
```

## Advanced Usage

### 1. Runtime Color Updates

```javascript
// Update a specific color value
themeManager.updateColor('primary.hue', 200); // Change primary to blue

// Create a custom theme based on current theme
const customTheme = themeManager.createCustomTheme('myTheme', {
  primary: { hue: 200, saturation: 80, lightness: 50 }
});
```

### 2. Listening to Theme Changes

```javascript
window.addEventListener('themeChanged', (event) => {
  console.log('Theme changed to:', event.detail.theme);
  console.log('New colors:', event.detail.colors);
});
```

### 3. Persistent Theme Selection

The system automatically saves the selected theme to localStorage and restores it on page load.

## Troubleshooting

### Colors Not Updating?

1. Check if `themeManager.loadSavedTheme()` is called in `main.jsx`
2. Verify CSS variables are being used instead of hardcoded colors
3. Clear browser cache and localStorage

### Theme Selector Not Working?

1. Ensure ThemeSelector is imported correctly
2. Check console for JavaScript errors
3. Verify theme names match those in `colors.js`

## File Structure

```
src/
├── config/
│   └── colors.js           # Main color configuration
├── utils/
│   └── themeManager.js     # Theme management logic
├── components/
│   └── ThemeSelector.jsx   # Theme selector UI
├── hooks/
│   └── useTheme.js         # React hook for themes
└── main.jsx                # Theme initialization
```

## Summary

This centralized color system allows you to:

- ✅ Change entire site colors from one file
- ✅ Switch themes dynamically
- ✅ Create custom themes easily
- ✅ Maintain consistent colors across all components
- ✅ Save user theme preferences
- ✅ Use themes in both CSS and JavaScript

Simply change `ACTIVE_THEME` in `/src/config/colors.js` to instantly transform your site's appearance!
