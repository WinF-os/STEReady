# STE Ready

Grade 6 to Grade 7 STE (Science, Technology and Engineering) entrance exam reviewer for the Philippines. Vanilla-JS PWA, no build step. Built on the same engine as CSE Ready.

- Subjects: English, Math, Science, Filipino, Abstract reasoning. Two exam types: STE (DepEd) and PSHS-style (tougher, no Filipino).
- Question bank is split per subject (`bank-*.js`): hand-written items plus generators with guaranteed-correct answers (Math, series, vocabulary, Science fact tables).
- Practice by subject, timed mock exams (quick / half / full), mistake review, progress tracking, optional Gemini "AI generate" (user pastes their own key).
- All data stays in the browser (localStorage key `steready-v1`).

Bump `STE_VERSION` in `app.js` and `CACHE_NAME` in `sw.js` together on every change.
Independent study aid, not affiliated with DepEd or any school. Item counts and coverage are approximate; each school sets its own test.

## Android app
- `android/` is a plain-Java WebView shell; `build-apk.ps1` copies the web files into it and builds `<Name>V1_00_02.apk`.
- Tap the version tag in the header to update: the app reads the latest GitHub Release of this repo, downloads the `.apk` asset and opens the Android installer (first time it asks to allow "Install unknown apps").
- Release steps: bump `versionName`/`versionCode` in `android/app/build.gradle` (versionCode = major*10000 + minor*100 + patch) together with the version in `app.js` and `sw.js`, run `build-apk.ps1`, then publish a release tagged `v1.00.NN` with the APK attached.
