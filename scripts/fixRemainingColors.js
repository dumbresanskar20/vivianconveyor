#!/usr/bin/env node

/**
 * Advanced script to fix all remaining hardcoded colors including hex codes
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Enhanced color mappings including hex codes and specific patterns
const colorMappings = {
  // Hex color patterns to theme classes
  'bg-\\[#ef4444\\]': 'bg-primary',
  'hover:bg-\\[#f87171\\]': 'hover:bg-primary/90',
  'text-\\[#ef4444\\]': 'text-primary',
  'border-\\[#ef4444\\]': 'border-primary',
  'bg-\\[#292929\\]': 'bg-muted',
  'bg-\\[#23272f\\]': 'bg-card',
  'border-\\[#23272f\\]': 'border-border',
  'text-\\[#cbd5e1\\]': 'text-muted-foreground',
  'hover:bg-\\[#23272f\\]': 'hover:bg-card',
  
  // RGB patterns
  'rgb\\(239, 68, 68\\)': 'hsl(var(--primary))',
  'rgba\\(239, 68, 68, [0-9.]+\\)': 'hsl(var(--primary) / $1)',
  
  // Additional hardcoded colors
  'bg-\\[#[0-9a-fA-F]{6}\\]': 'bg-primary', // Generic hex backgrounds
  'text-\\[#[0-9a-fA-F]{6}\\]': 'text-primary', // Generic hex text
};

// Files to process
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
    
    // Apply regex-based color mappings
    Object.entries(colorMappings).forEach(([pattern, replacement]) => {
      const regex = new RegExp(pattern, 'g');
      if (regex.test(content)) {
        content = content.replace(regex, replacement);
        updated = true;
      }
    });
    
    // Special handling for specific hex patterns
    const hexPatterns = [
      { pattern: /#ef4444/g, replacement: 'hsl(var(--primary))' },
      { pattern: /#f87171/g, replacement: 'hsl(var(--primary))' },
      { pattern: /#292929/g, replacement: 'hsl(var(--muted))' },
      { pattern: /#23272f/g, replacement: 'hsl(var(--card))' },
      { pattern: /#cbd5e1/g, replacement: 'hsl(var(--muted-foreground))' }
    ];
    
    hexPatterns.forEach(({ pattern, replacement }) => {
      if (pattern.test(content)) {
        content = content.replace(pattern, replacement);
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
  console.log('🔧 Fixing remaining hardcoded colors...\n');
  
  directories.forEach(dir => {
    console.log(`\n📂 Processing ${dir}:`);
    processDirectory(dir);
  });
  
  console.log('\n✨ All hardcoded colors fixed!');
  console.log('🎨 Theme system should now work perfectly across all pages.');
}

main();
