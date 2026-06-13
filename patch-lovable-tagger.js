import fs from 'fs';
import path from 'path';

const filesToPatch = [
  'node_modules/lovable-tagger/dist/index.js',
  'node_modules/lovable-tagger/dist/index.cjs'
];

filesToPatch.forEach(relPath => {
  const filePath = path.resolve(relPath);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    let patched = false;

    // Patch ESM
    if (content.includes('import resolveConfig from "tailwindcss/resolveConfig.js";')) {
      content = content.replace(
        'import resolveConfig from "tailwindcss/resolveConfig.js";',
        'const resolveConfig = (c) => c;'
      );
      patched = true;
    }

    // Patch CommonJS
    if (content.includes('require("tailwindcss/resolveConfig.js")')) {
      content = content.replace(
        'require("tailwindcss/resolveConfig.js")',
        '(() => ((c) => c))()'
      );
      patched = true;
    }

    if (patched) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Successfully patched ${relPath} for Tailwind v4 compatibility!`);
    } else {
      console.log(`${relPath} was already patched or doesn't need patching.`);
    }
  } else {
    console.log(`${relPath} not found.`);
  }
});
