import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper to handle paths in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths relative to the project root
const srcDir = path.resolve(__dirname, '../src'); 
const outputDir = path.resolve(__dirname, '../src/locales');
const outputFile = path.join(outputDir, 'en.json');

const results = {};

// 1. Ensure the locales directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 2. Function to scan files
function scanDirectory(directory) {
  const files = fs.readdirSync(directory);

  files.forEach(file => {
    const fullPath = path.join(directory, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      // Skip node_modules
      if (file !== 'node_modules') {
        scanDirectory(fullPath);
      }
    } else if (file.endsWith('.jsx') || file.endsWith('.tsx') || file.endsWith('.js')) {
      extractStrings(fullPath);
    }
  });
}

// 3. Regex to find text between tags
function extractStrings(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  // Finds text between > and < tags
  const regex = /t\(['"]([^'"]+)['"]\)/g; 
  let match;

  while ((match = regex.exec(content)) !== null) {
    const text = match[1].trim();
    // Only extract if it looks like actual words/sentences
    if (text && text.length > 1 && !text.includes('=>') && !text.includes('{')) {
      const key = text.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 30);
      results[key] = text;
    }
  }
}

// 4. Run and Save
console.log("🔍 Scanning SheHealth source files for text...");
scanDirectory(srcDir);

fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));
console.log(`✅ Extracted ${Object.keys(results).length} strings to ${outputFile}`);