const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const logoPath = path.join(__dirname, '../src/assets/logo.svg');
const resDir = path.join(__dirname, '../android/app/src/main/res');

const densities = [
    { folder: 'mipmap-mdpi', size: 48, fgSize: 108 },
    { folder: 'mipmap-hdpi', size: 72, fgSize: 162 },
    { folder: 'mipmap-xhdpi', size: 96, fgSize: 216 },
    { folder: 'mipmap-xxhdpi', size: 144, fgSize: 324 },
    { folder: 'mipmap-xxxhdpi', size: 192, fgSize: 432 },
];

async function generateIcons() {
    console.log('Generating Android app launcher icons from logo.svg...');

    // Read SVG buffer
    const svgBuffer = fs.readFileSync(logoPath);

    for (const d of densities) {
        const targetFolder = path.join(resDir, d.folder);
        if (!fs.existsSync(targetFolder)) {
            fs.mkdirSync(targetFolder, { recursive: true });
        }

        // 1. Generate ic_launcher.png (Solid white background card with centered logo)
        const logoResized = await sharp(svgBuffer)
            .resize({
                width: Math.round(d.size * 0.85),
                height: Math.round(d.size * 0.85),
                fit: 'contain',
                background: { r: 255, g: 255, b: 255, alpha: 0 }
            })
            .toBuffer();

        await sharp({
            create: {
                width: d.size,
                height: d.size,
                channels: 4,
                background: { r: 15, g: 23, b: 42, alpha: 1 } // #0f172a navy
            }
        })
            .composite([{ input: logoResized, gravity: 'center' }])
            .png()
            .toFile(path.join(targetFolder, 'ic_launcher.png'));

        // 2. Generate ic_launcher_round.png
        await sharp({
            create: {
                width: d.size,
                height: d.size,
                channels: 4,
                background: { r: 15, g: 23, b: 42, alpha: 1 }
            }
        })
            .composite([{ input: logoResized, gravity: 'center' }])
            .png()
            .toFile(path.join(targetFolder, 'ic_launcher_round.png'));

        // 3. Generate ic_launcher_foreground.png (Transparent background with centered logo)
        const fgLogoResized = await sharp(svgBuffer)
            .resize({
                width: Math.round(d.fgSize * 0.72),
                height: Math.round(d.fgSize * 0.72),
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .toBuffer();

        await sharp({
            create: {
                width: d.fgSize,
                height: d.fgSize,
                channels: 4,
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            }
        })
            .composite([{ input: fgLogoResized, gravity: 'center' }])
            .png()
            .toFile(path.join(targetFolder, 'ic_launcher_foreground.png'));

        console.log(`Generated icons for ${d.folder}`);
    }

    console.log('ALL Android app launcher icons successfully generated and replaced!');
}

generateIcons().catch(err => {
    console.error('Error generating icons:', err);
});
