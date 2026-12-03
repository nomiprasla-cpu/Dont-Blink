import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function configureIOS() {
  const plistPath = path.join(rootDir, 'ios', 'App', 'App', 'Info.plist');
  if (existsSync(plistPath)) {
    let plist = await readFile(plistPath, 'utf8');

    const cameraDesc =
      "Don't Blink uses the front camera to detect blinks and eye movement on your device. Nothing is recorded or uploaded.";

    if (!plist.includes('NSCameraUsageDescription')) {
      plist = plist.replace(
        '</dict>',
        `\t<key>NSCameraUsageDescription</key>\n\t<string>${cameraDesc}</string>\n</dict>`
      );
    }

    if (!plist.includes('ITSAppUsesNonExemptEncryption')) {
      plist = plist.replace(
        '</dict>',
        `\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n</dict>`
      );
    }

    plist = plist.replace(
      /<key>UISupportedInterfaceOrientations<\/key>\s*<array>[\s\S]*?<\/array>/,
      `<key>UISupportedInterfaceOrientations</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>`
    );

    plist = plist.replace(
      /<key>UISupportedInterfaceOrientations~ipad<\/key>\s*<array>[\s\S]*?<\/array>/,
      `<key>UISupportedInterfaceOrientations~ipad</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>`
    );

    await writeFile(plistPath, plist, 'utf8');
    console.log('Updated ios/App/App/Info.plist');
  }

  const pbxprojPath = path.join(rootDir, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');
  if (existsSync(pbxprojPath)) {
    let pbx = await readFile(pbxprojPath, 'utf8');
    pbx = pbx.replace(/TARGETED_DEVICE_FAMILY = "[^"]+";/g, 'TARGETED_DEVICE_FAMILY = "1";');
    pbx = pbx.replace(/TARGETED_DEVICE_FAMILY = 1,2;/g, 'TARGETED_DEVICE_FAMILY = 1;');
    await writeFile(pbxprojPath, pbx, 'utf8');
    console.log('Updated iOS project.pbxproj to iPhone-only (TARGETED_DEVICE_FAMILY = 1)');
  }
}

async function configureAndroid() {
  const manifestPath = path.join(rootDir, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
  if (existsSync(manifestPath)) {
    let manifest = await readFile(manifestPath, 'utf8');

    const permissions = [
      '<uses-permission android:name="android.permission.CAMERA" />',
      '<uses-permission android:name="android.permission.VIBRATE" />',
      '<uses-feature android:name="android.hardware.camera.front" android:required="true" />'
    ];

    for (const perm of permissions) {
      if (!manifest.includes(perm)) {
        manifest = manifest.replace('</manifest>', `    ${perm}\n</manifest>`);
      }
    }

    if (!manifest.includes('android:screenOrientation=')) {
      manifest = manifest.replace(
        '<activity',
        '<activity\n            android:screenOrientation="portrait"'
      );
    } else {
      manifest = manifest.replace(
        /android:screenOrientation="[^"]*"/,
        'android:screenOrientation="portrait"'
      );
    }

    await writeFile(manifestPath, manifest, 'utf8');
    console.log('Updated android/app/src/main/AndroidManifest.xml');
  }

  const varsPath = path.join(rootDir, 'android', 'variables.gradle');
  if (existsSync(varsPath)) {
    let vars = await readFile(varsPath, 'utf8');
    vars = vars.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 26');
    await writeFile(varsPath, vars, 'utf8');
    console.log('Updated android/variables.gradle minSdkVersion = 26');
  }
}

async function main() {
  await configureIOS();
  await configureAndroid();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
