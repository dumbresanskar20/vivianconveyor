import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Palette, Check } from "lucide-react";
import themeManager from '../utils/themeManager';

const ThemeSelector = ({ className = "" }) => {
  const [currentTheme, setCurrentTheme] = useState(themeManager.getCurrentTheme());
  const [isOpen, setIsOpen] = useState(false);
  const [availableThemes, setAvailableThemes] = useState([]);

  useEffect(() => {
    // Get available themes
    setAvailableThemes(themeManager.getAvailableThemes());

    // Listen for theme changes
    const handleThemeChange = (event) => {
      setCurrentTheme(event.detail.theme);
    };

    window.addEventListener('themeChanged', handleThemeChange);
    return () => window.removeEventListener('themeChanged', handleThemeChange);
  }, []);

  const handleThemeChange = (themeKey) => {
    themeManager.applyTheme(themeKey);
    setCurrentTheme(themeKey);
    setIsOpen(false);
  };

  const getCurrentThemeName = () => {
    const theme = availableThemes.find(t => t.key === currentTheme);
    return theme ? theme.name : 'Current Theme';
  };

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2"
      >
        <Palette size={16} />
        {getCurrentThemeName()}
      </Button>

      {isOpen && (
        <Card className="absolute top-full mt-2 right-0 z-50 p-4 min-w-[200px] bg-card border border-border">
          <h3 className="text-sm font-semibold mb-3 text-foreground">Choose Theme</h3>
          <div className="space-y-2">
            {availableThemes.map((theme) => (
              <button
                key={theme.key}
                onClick={() => handleThemeChange(theme.key)}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                  currentTheme === theme.key
                    ? 'bg-[#E93535] text-[#E93535]-foreground'
                    : 'hover:bg-muted text-foreground'
                }`}
              >
                <span>{theme.name}</span>
                {currentTheme === theme.key && <Check size={16} />}
              </button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default ThemeSelector;
