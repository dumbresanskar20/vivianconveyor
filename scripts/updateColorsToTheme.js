#!/usr/bin/env node

/**
 * Script to automatically update hardcoded colors to use centralized theme system
 * This will replace common hardcoded Tailwind colors with theme-aware classes
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Color mappings from hardcoded to theme classes
const colorMappings = {
  // Background colors
  'bg-gray-900': 'bg-background',
  'bg-gray-800': 'bg-card',
  'bg-gray-700': 'bg-muted',
  'bg-slate-900': 'bg-background',
  'bg-slate-800': 'bg-card',
  
  // Text colors
  'text-white': 'text-foreground',
  'text-gray-100': 'text-foreground',
  'text-gray-200': 'text-foreground',
  'text-gray-300': 'text-muted-foreground',
  'text-gray-400': 'text-muted-foreground',
  
  // Primary/Brand colors
  'text-red-500': 'text-primary',
  'text-red-400': 'text-primary',
  'bg-red-500': 'bg-primary',
  'bg-red-600': 'bg-primary',
  'hover:text-red-400': 'hover:text-primary',
  'hover:bg-red-600': 'hover:bg-primary',
  
  // Border colors
  'border-gray-700': 'border-border',
  'border-gray-600': 'border-border',
  'border-red-500': 'border-primary',
  
  // Ring colors
  'ring-red-500': 'ring-primary',
  'focus:ring-red-500': 'focus:ring-primary',
};

// Directories to process
const directories = [
  'src/pages/products',
  'src/pages/pricing', 
  'src/pages/blog',
  'src/components',
  'src/pages'
];

function updateColorsInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;
    
    // Apply color mappings
    Object.entries(colorMappings).forEach(([oldColor, newColor]) => {
      const regex = new RegExp(`\\b${oldColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g');
      if (content.includes(oldColor)) {
        content = content.replace(regex, newColor);
        updated = true;
      }
    });
    
    if (updated) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Updated: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dirPath) {
  const fullPath = path.join(path.dirname(__dirname), dirPath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  Directory not found: ${dirPath}`);
    return;
  }
  
  const files = fs.readdirSync(fullPath, { withFileTypes: true });
  let updatedCount = 0;
  
  files.forEach(file => {
    if (file.isFile() && (file.name.endsWith('.jsx') || file.name.endsWith('.js'))) {
      const filePath = path.join(fullPath, file.name);
      if (updateColorsInFile(filePath)) {
        updatedCount++;
      }
    }
  });
  
  console.log(`📁 ${dirPath}: ${updatedCount} files updated`);
}

function main() {
  console.log('🎨 Starting color theme migration...\n');
  
  directories.forEach(dir => {
    console.log(`\n📂 Processing ${dir}:`);
    processDirectory(dir);
  });
  
  console.log('\n✨ Color theme migration complete!');
  console.log('\n📝 Next steps:');
  console.log('1. Test the site to ensure all colors look correct');
  console.log('2. Change ACTIVE_THEME in src/config/colors.js to test different themes');
  console.log('3. Use the ThemeSelector in the navbar to switch themes dynamically');
}

main();
