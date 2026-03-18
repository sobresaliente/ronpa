# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is
A Danganronpa-inspired web app where you "call" Monokuma. You speak into your mic (Web Speech API), your speech is transcribed, and Monokuma responds in character via Gemini 2.0 Flash.

## Commands

### Backend (Go)
```bash
cd backend
export PATH="/opt/homebrew/bin:$PATH"   # if `go` is not in PATH
go build ./...                          # verify it compiles
GEMINI_API_KEY=your_key go run main.go  # start server on :8080
```

### Frontend (React + Vite)
```bash
cd frontend
npm run dev    # dev server on :5173
npm run build  # production build
npx tsc --noEmit  # type-check only
```

### Running both together
Terminal 1: `cd backend && GEMINI_API_KEY=your_key go run main.go`
Terminal 2: `cd frontend && npm run dev`
Open `http://localhost:5173` in Chrome.

## Architecture

### Backend (`backend/`)
- `main.go` — chi router, CORS (allows `:5173`, `:4173`), starts on `:8080`
- `handler/chat.go` — `POST /api/chat` handler; manages session lookup, delegates to Gemini, stores history
- `gemini/client.go` — raw `net/http` Gemini REST client (no SDK). Uses `gemini-2.0-flash`, temperature 0.9, 300 max tokens
- `prompt/monokuma.go` — Monokuma's system prompt (his entire personality lives here)
- `session/store.go` — in-memory conversation store; `sync.RWMutex` over `map[string][]Message`, capped at 20 messages per session

**API contract:**
```
POST /api/chat
Body:    { "session_id": "hex-or-empty", "message": "user text" }
Returns: { "reply": "monokuma response", "session_id": "hex" }
```
Session ID is generated server-side on first message and echoed back on every response.

### Frontend (`frontend/src/`)
- `App.tsx` — two-state machine: `idle` (CallScreen) → `in-call` (ChatView)
- `components/CallScreen.tsx` — incoming call UI with answer/decline buttons
- `components/ChatView.tsx` — main conversation; orchestrates speech recognition + chat hooks
- `components/SpeechBubble.tsx` — Monokuma's replies with typewriter animation
- `components/UserBubble.tsx` — user's transcribed speech
- `components/MicButton.tsx` — toggle mic, pulsing animation while recording
- `components/MonokumaAvatar.tsx` — SVG Monokuma bear with idle/talking/laughing states
- `hooks/useSpeechRecognition.ts` — Web Speech API wrapper; calls `onFinalTranscript` callback when speech ends
- `hooks/useChat.ts` — message state + API calls; manages `sessionId` across requests
- `lib/api.ts` — fetch wrapper for the backend, reads `VITE_API_URL` env var (defaults to `localhost:8080`)

### Styling
- Tailwind v4 (via `@tailwindcss/vite` plugin, no `tailwind.config.js` needed)
- Custom CSS classes in `index.css`: `.crosshatch`, `.speech-bubble`, `.user-bubble`, `.mic-pulse`, `.avatar-bob`, `.answer-ring`, `.dr-panel`
- CSS variables: `--dr-pink`, `--dr-black`, `--dr-white`, `--dr-red`, `--dr-yellow`
- Fonts: Russo One (headings), Rajdhani (body) — loaded from Google Fonts

## Key notes
- Web Speech API requires Chrome for full support. Firefox has very limited support; the UI shows a fallback message.
- The speech API works on `localhost` (no HTTPS needed for dev). Production needs HTTPS.
- Conversation history is in-memory — restarting the Go server resets all sessions.
- To change Monokuma's personality, edit `backend/prompt/monokuma.go`.
- To swap the AI model, change the `apiURL` constant in `backend/gemini/client.go`.
