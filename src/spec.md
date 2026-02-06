# Specification

## Summary
**Goal:** Build a Social Studies quiz app with a complete quiz flow, backend-served question bank, and score/accuracy tracking, presented in a cohesive educational theme.

**Planned changes:**
- Create frontend quiz UI with start screen, single-question view with multiple-choice answers, progress indicator, and next/submit flow.
- Implement quiz results screen showing total correct, total questions, score (1 point per correct), and accuracy percentage.
- Add backend question bank and API to fetch a fixed-length quiz (e.g., 10) returning only question id, prompt, and options (no correct answer data to client).
- Add backend answer submission/validation API returning correctness and updated running totals; prevent multiple submissions for the same question in a session.
- Wire frontend to backend for quiz fetching and per-question answer submission; update running score/accuracy indicators after each response.
- Add “Play again” to reset state and start a new quiz session with freshly fetched questions.
- Apply a consistent visual theme suitable for Social Studies/education, using a warm earthy palette (avoid blue/purple as primary accents).
- Add and render required generated static images from `frontend/public/assets/generated` (logo/wordmark on start screen; background/header pattern/hero image).

**User-visible outcome:** Users can start a Social Studies quiz, answer questions one at a time while seeing progress and running performance, then view final score and accuracy and play again with a new session and refreshed questions.
