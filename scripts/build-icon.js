const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '../src/assets/logo.svg');
const svgContent = fs.readFileSync(svgPath, 'utf8');

// Extract paths from SVG
const pathRegex = /<path\s+[^>]*fill="([^"]+)"[^>]*d="([^"]+)"/g;
let match;
const vectorPaths = [];

// Clean up SVG d string
function cleanD(d) {
    return d.replace(/\s+/g, ' ').trim();
}

// Regex to capture fill and d attribute
const pathBlockRegex = /<path\b[^>]*>/gi;
const blocks = svgContent.match(pathBlockRegex) || [];

for (const block of blocks) {
    const fillMatch = block.match(/fill="([^"]+)"/i);
    const dMatch = block.match(/d="([^"]+)"/is);

    if (fillMatch && dMatch) {
        const fill = fillMatch[1];
        const d = cleanD(dMatch[1]);
        vectorPaths.push({ fill, d });
    }
}

console.log(`Found ${vectorPaths.length} paths in SVG`);

// Build Android Vector Drawable XML
// ViewBox is 1779 x 849
// Target viewport 108 x 108
// Logo size target: width = 80dp, height = 38.17dp
// Scale = 80 / 1779 = 0.044969
// TranslateX = (108 - 80) / 2 = 14
// TranslateY = (108 - 38.17) / 2 = 34.9

const xmlHeader = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <group
        android:translateX="14"
        android:translateY="34.9"
        android:scaleX="0.044969"
        android:scaleY="0.044969">
`;

let xmlBody = '';
for (const p of vectorPaths) {
    xmlBody += `        <path\n            android:fillColor="${p.fill}"\n            android:pathData="${p.d}" />\n`;
}

const xmlFooter = `    </group>
</vector>
`;

const vectorXml = xmlHeader + xmlBody + xmlFooter;

const targetFile1 = path.join(__dirname, '../android/app/src/main/res/drawable/ic_launcher_foreground.xml');
const targetFile2 = path.join(__dirname, '../android/app/src/main/res/drawable-v24/ic_launcher_foreground.xml');

// Ensure directory exists
fs.mkdirSync(path.dirname(targetFile1), { recursive: true });
fs.mkdirSync(path.dirname(targetFile2), { recursive: true });

fs.writeFileSync(targetFile1, vectorXml, 'utf8');
fs.writeFileSync(targetFile2, vectorXml, 'utf8');

console.log('Successfully generated ic_launcher_foreground.xml in drawable and drawable-v24!');
