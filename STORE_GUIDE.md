# App Store & Google Play Submission Guide — Don't Blink

## 1. Developer Accounts & Costs
- **Apple Developer Program:** $99 USD / year (required for App Store Connect & iOS distribution).
- **Google Play Console:** $25 USD one-time registration fee.

---

## 2. Building & Uploading

### One-Time Native Setup
```bash
npm install
npm run vendor
npm run assets:render
npm run assets:native
npx cap add ios
npx cap add android
npm run native:configure
npx cap sync
```

### iOS (App Store Connect)
1. Open `ios/App/App.xcworkspace` in Xcode (`npx cap open ios`).
2. Confirm **Deployment Info**: iPhone only (`TARGETED_DEVICE_FAMILY = 1`), **Portrait** orientation only.
3. Confirm `Info.plist` includes:
   - `NSCameraUsageDescription`: `"Don't Blink uses the front camera to detect blinks and eye movement on your device. Nothing is recorded or uploaded."`
   - `ITSAppUsesNonExemptEncryption`: `NO` (`false`)
4. Select **Any iOS Device (arm64)** → **Product → Archive**.
5. In Xcode Organizer, choose **Distribute App → App Store Connect → Upload**.

### Android (Google Play Console)
1. Open `android/` in Android Studio (`npx cap open android`).
2. Confirm `minSdkVersion = 26` in `android/variables.gradle` and `CAMERA` / `VIBRATE` + `android.hardware.camera.front` in `AndroidManifest.xml`.
3. Choose **Build → Generate Signed Bundle / APK → Android App Bundle (AAB)**.
4. Create or select your upload keystore (`.jks`), build the **release** `.aab`, and upload it to Google Play Console (Internal Testing → Production).

---

## 3. Signing-Key Backup Warning
- **Android:** Losing your upload keystore (`.jks`) or keystore passwords permanently prevents you from publishing updates unless you use Play App Signing reset with Google Support. Back up your `.jks` file and passwords in a password manager and offline encrypted storage immediately.
- **iOS:** Enable Automatic Signing or export your **iOS Distribution Certificate (.p12)** and private key from Keychain Access and store them securely.

---

## 4. Store Listing Copy & Keywords

- **App Name:** Don't Blink
- **Subtitle (iOS, 30 chars):** Real-Time Staring Contest
- **Short Description (Android, 80 chars):** Outstare hyper-realistic eyes using your front camera. Blink once and lose!
- **Promotional Text (iOS):** Lock eyes with human and animal rivals. Can you survive the distractions without blinking?

**Full Description:**
> Think you have nerves of steel? **Don't Blink** turns your phone's front camera into a real-time staring contest referee.
>
> A pair of hyper-realistic rival eyes stares straight back at you—following your gaze and growing visibly strained the longer you last. Even a tiny partial blink or a glance away ends the round instantly. There are no winners—only high scores.
>
> **Features:**
> - **Instant On-Device Eye Tracking:** Catches even micro-blinks and quick glances in real time.
> - **Custom Rival Eyes:** Choose from 8 human iris colors, 6 eye shapes, or face off against Cat, Wolf, Owl, Goat, and Snake eyes.
> - **Three Escalating Difficulty Tiers:** Easy, Normal, and Hard unleash buzzing flies, dangling spiders, screen shakes, fake alerts, and jump scares.
> - **100% Private & Offline:** All camera processing happens on your device. Nothing is recorded, uploaded, or tracked.

**Keywords (iOS, 100 chars):**
`staring contest,dont blink,eye tracking,blink game,arcade,reaction,reflex,camera game,challenge`

---

## 5. Privacy Answers ("Data Not Collected")
- **Privacy Policy URL:** Host `www/privacy.html` on your static domain (e.g. GitHub Pages) and paste that URL in both stores.
- **App Store Connect (App Privacy):** Select **No, we do not collect data from this app**.
- **Google Play (Data Safety):** Answer **No** to "Does your app collect or share any of the required user data types?". Camera frames are processed ephemerally in RAM and never leave the device.

---

## 6. Age Rating
- **Target Rating:** **9+** (Apple) / **Everyone 10+ / PEGI 7** (Google Play).
- **Questionnaire Answers:** Mark **Infrequent/Mild Horror/Fear Themes** due to the Hard-mode `"BOO!"` jump scare and dangling spider distraction. All other categories (violence, gambling, user-generated content, data sharing) = **None**.

---

## 7. Reviewer Notes
Copy into App Review Notes (App Store Connect) & App Access Instructions (Play Console):
> - No login or account is required.
> - A physical device with a front-facing camera is required (iOS Simulator has no camera feed).
> - Grant camera permission on launch, face the front camera until the status reads "Locked on", then tap **Start**.
> - All computer-vision processing runs offline on-device via MediaPipe; zero network requests are made.

---

## 8. Known Rejection Risks & Mitigations
1. **Fake Incoming Call / Fake Message Toast Distractions:**
   - Apple (Guideline **4.2 / 5.2** & deceptive UI) and Google Play (Deceptive Behavior policy) can reject apps that imitate native OS system alerts or phone calls to trick users into tapping outside the game.
   - *Mitigation already built in:* The game's toast and call distractions use the app's dark-violet/amber aesthetic (`#231b3f` / `#ffb547`), have `pointer-events: none` (they cannot intercept taps), and only appear during an active staring round. If a reviewer still flags them, swap `'fakeCall'` and `'toast'` in `www/distractions.js` for harmless in-world alerts (e.g., `"RIVAL TAUNT"`).
2. **Minimum Functionality (Apple Guideline 4.2):**
   - Emphasize the customizable procedural eye styles, three escalating difficulty modes, per-level top-10 leaderboards, and synthesized Web Audio in your store screenshots and reviewer notes.
