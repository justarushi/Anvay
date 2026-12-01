# Anvay — Voice-Native Learning Mentor

A voice-first Socratic mentor for Indian learners. No backend. No account. Starts with zero secret keys.

## Why Anvay

Learning in India is delivered, never verified. Anvay diagnoses what a learner already knows aloud, builds a persistent concept-level gap map, teaches only one gap at a time using Indian analogies (without dumping full answers), verifies mastery via **Teach-Back** ("confused classmate" roleplay), supports **2-Minute Proactive Recall**, escalates to a **Human Mentor** with the full concept map attached, and issues a shareable **Spoken Proof** certificate.

## Quick Start (Docker — One Command, Zero Keys Needed)

```bash
docker compose up --build
```

Open **http://localhost:3000** in Chrome or Edge.
- Works out of the box with **no `.env` file** and **no secret keys** (shows `Key not set · Demo Mode` and runs offline Socratic lessons + browser TTS).
- To enable **Gemini Voice (TTS)** + **Live Gemini Tutor** on any topic:
  - Copy `.env.example` to `.env` and set `VITE_GEMINI_KEY=...`, **or**
  - Click `Key not set` / Settings in the app UI and paste your Gemini API key (stored only in browser `localStorage`).

## Local Development

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in Chrome 112+ or Edge 112+ (for Web Speech API mic input; typing fallback works in every browser).

## Verification

```bash
npm test
npm run build
```

## Key Features

- **3 Learner Segments & 9 Curated Goals**: School Student (Foundational reading aloud, Fractions, Electricity), College Student (FPGA, Viva defense, Data Structures), Working Adult / Homemaker (AI at work, Spreadsheets, Pitching a skill) + any custom topic.
- **Audio-Reactive Voice Studio**: Live Voice Orb driven by Web Audio `AnalyserNode`, barge-in ("Tap to Interrupt"), live transcript editing, and Hinglish / Hindi / English support.
- **Persistent Concept Atlas & 2-Min Proactive Recall**: Tracks verified vs gap concepts across sessions in browser storage and lets learners trigger a 2-minute spoken recall call on their weakest gap.
- **Mentor Handoff Packet**: Escalates after repeated struggle with a downloadable/copyable Concept Map brief so the learner never starts from zero.
- **Spoken Proof Card**: Generates a shareable oral mastery code & downloadable SVG certificate.

## Dependencies

- React 18, Vite 4, Tailwind CSS 3
- Web Speech API + Web Audio API (browser built-in)
- Optional: Gemini API (`gemini-3.8-flash-tts` / `gemini-2.5-flash-preview-tts` for natural voice, `gemini-3.5-flash-lite` / `gemini-3.8-flash` for live Socratic tutoring)


PS : try it out here. Here's the link. 
https://anvay-voice-mentor.vercel.app/
