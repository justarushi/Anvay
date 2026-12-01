# DEMO_SCRIPT.md — Anvay 3-Minute Demo

## Setup
Open Chrome. Navigate to http://localhost:5173 (or the deployed HTTPS URL).

## Script

**00:00** — Screen shows the Anvay profile selection screen with three large buttons.
Narrator: This is Anvay — a voice-first mentor that teaches by asking you to explain.

**00:10** — Tap College Student.
App speaks: College Student.

**00:15** — Welcome screen appears. App speaks: Namaste! Main Anvay hoon. Aap kya seekhna chahte hain?
Mic animation pulses. Voice State shows Listening.

**00:22** — Say into the mic: FPGA kya hota hai.
Live transcript appears on screen.

**00:30** — App speaks: Toh aap FPGA kya hota hai seekhna chahte hain, sahi?
Say: Haan.

**00:35** — NOISE FAILURE DEMO.
App speaks: Jo aapko pata hai, mujhe apni language mein samjhaiye. Countdown timer shows 30 seconds.
Speak softly or make noise — app says: Awaaz clear nahi aayi, dobara bolenge? This is the confidence failure handling. App retries listening.

**00:50** — Speak clearly: FPGA ek programmable chip hota hai jo hardware configure karta hai, Field Programmable Gate Array.
Transcript appears on screen.

**01:00** — App shows Thinking state. Concept map appears with green node for FPGA definition and two orange gap nodes.
App speaks: Aapko FPGA definition pata hai. How FPGAs Are Programmed pe thoda kaam karte hain.

**01:10** — App speaks the teaching text for HDL and hardware description.

**01:20** — INTERRUPTION DEMO.
While app is speaking, tap the red Tap to interrupt button.
App stops mid-sentence. Listening state activates immediately.
Say: Samajh gaya, aage batao.
App resumes.

**01:30** — App speaks: Ab aap mujhe samjhaiye, main confuse hoon.
Say: HDL se program karte hain, Hardware Description Language use karke. VHDL ya Verilog mein circuit define karte hain.

**01:45** — App speaks follow-up: Agar main ek simple AND gate banana chahta hoon FPGA pe, main kya use karoonga?
Say: HDL use karoonga, specifically Verilog mein AND gate define karoonga.

**02:00** — Score appears on screen: 4 out of 5.
App speaks: 4 out of 5. Bahut badhiya! Aapne HDL achhi tarah samjhaya. First gap node turns green.

**02:10** — App teaches gap 2: FPGA vs Microcontroller.

**02:20** — Teach-back: Say: FPGA parallel processing karta hai unlike microcontroller jo sequential hota hai. FPGA mein custom reconfigurable circuit hoti hai.

**02:35** — Score: 4 out of 5. Second node turns green. All nodes green.

**02:45** — Session Complete screen shows. All concepts marked understood.
App speaks: Bahut badhiya! Aapne sab concepts samajh liye. Shabash!

**03:00** — End of demo.

## Notes
- Use headphones to avoid echo during the demo recording.
- The scripted demo button runs the full FPGA flow automatically without a microphone.