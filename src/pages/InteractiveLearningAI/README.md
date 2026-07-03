# InteractiveLearningAI Module

## Purpose
InteractiveLearningAI renders an AI tutor experience that streams a HeyGen avatar, listens to the learner via browser speech recognition, and responds in real time. It combines UI scaffolding (course header, tabs, notes/transcript placeholders) with the logic that manages the avatar session lifecycle.

## High-Level Flow
1. `startSession` retrieves a HeyGen access token (`/heygen/fetchAccesToken`), instantiates a `StreamingAvatar`, and wires up event listeners.
2. The avatar stream is attached to the `<video>` element rendered by `VideoStreamingComponent` once the `STREAM_READY` event fires.
3. Browser speech recognition (via `react-speech-recognition`) starts in continuous mode. When the transcript finalizes, `fetchLLMResponse` is called (currently just echoes the user text) and the returned text is spoken by the avatar using `TaskType.REPEAT`.
4. While the avatar is speaking, the microphone is paused and the transcript buffer cleared. After a 700 ms cooldown (`SPEAK_COOLDOWN_MS`), listening resumes.
5. `stopSession` or the `STREAM_DISCONNECTED` event tears everything down, stops the avatar, clears refs, and stops the mic.

## Key Components
- `index.tsx`
  - Orchestrates session state (`sessionActive`, `sessionLoading`, `isSpeaking`).
  - Manages refs (`videoRef`, `avatarRef`, cooldown timers) and hooks into speech recognition.
  - Lazily loads the shared `Heading` component and wraps the layout in the global `<Loading>` component.
- `VideoStreamingComponent.tsx`
  - Renders the HeyGen video element and session control buttons (`Begin Course` / `Stop`).
  - Shows an overlay for lesson metadata (currently placeholders) and falls back to `AiLearningVideoLoader` while waiting for a poster/stream.
- `TitleAndShare.tsx`
  - Displays course meta information (title, posted date) and engagement actions (views, like/dislike) with placeholder bindings.
- `TabsComponent.tsx`
  - Provides three tabs: Overview, My Notes, Transcript. Most data bindings are stubbed, but the structure aligns with other learning modules (lesson navigation, Quill editor, transcript list).
- `styles.module.scss`
  - Scoped styling for the page: layout wrappers, course header, lesson navigation card, transcript panel, and action buttons around the avatar player.

## External Dependencies & APIs
- [`@heygen/streaming-avatar`](https://www.npmjs.com/package/@heygen/streaming-avatar) for real-time avatar streaming (`StreamingAvatar`, `StreamingEvents`, `AvatarQuality`, `TaskType`).
- `react-speech-recognition` for browser-based microphone capture and transcript management.
- `react-toastify` for user notifications.
- Local shared components: `Heading`, `Loading`, `Button`, `QuillEditorComponent`, and `AiLearningVideoLoader`.
- Service client `instance` (Axios wrapper) hitting `/heygen/fetchAccesToken` to obtain the session token.

## Implementation Notes
- `fetchLLMResponse` is stubbed; integrate the actual lesson-specific LLM endpoint here to return contextual responses.
- Lesson metadata (title, description, navigation, notes, transcript) currently reference placeholders and commented code. Wire up to course APIs when available.
- The mic cooldown prevents the avatar and microphone from talking over each other. Adjust `SPEAK_COOLDOWN_MS` if responsiveness needs tuning.
- Clean-up on unmount ensures avatar sessions are closed and listeners removed; confirm no memory leaks when integrating additional hooks.
- The fallback poster image in `VideoStreamingComponent` references the Booker avatar. Swap if the course uses a different persona.

## Testing / Debugging Tips
- HeyGen tokens expire quickly; failures during `startSession` usually stem from missing or invalid tokens—surface detailed errors in the toast if needed.
- Keep an eye on the console logs (`Speak →`, `RSL start`, `HeyGen STREAM_READY`, etc.) to trace the session lifecycle.
- To test speech recognition in unsupported browsers, gate the UI by checking `browserSupportsSpeechRecognition` before enabling the Begin Course button.
- When wiring real transcript content, ensure the list stays scrollable (`max-height: 260px` with custom scrollbar styling) and memoize heavy computations to avoid tab rendering jitter.
