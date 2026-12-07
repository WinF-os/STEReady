# STE Ready

Grade 6 to Grade 7 STE (Science, Technology and Engineering) entrance exam reviewer for the Philippines. Vanilla-JS PWA, no build step. Built on the same engine as CSE Ready.

- Subjects: English, Math, Science, Filipino, Abstract reasoning. Two exam types: STE (DepEd) and PSHS-style (tougher, no Filipino).
- Question bank is split per subject (`bank-*.js`): hand-written items plus generators with guaranteed-correct answers (Math, series, vocabulary, Science fact tables).
- Practice by subject, timed mock exams (quick / half / full), mistake review, progress tracking, optional Gemini "AI generate" (user pastes their own key).
- All data stays in the browser (localStorage key `steready-v1`).

Bump `STE_VERSION` in `app.js` and `CACHE_NAME` in `sw.js` together on every change.
Independent study aid, not affiliated with DepEd or any school. Item counts and coverage are approximate; each school sets its own test.
