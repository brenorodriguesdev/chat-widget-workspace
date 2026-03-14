# PDF-based AI Chat Widget – NX Monorepo MVP

A full-stack MVP for a PDF-based AI chat widget: NestJS backend with OpenAI vector stores + file_search, and a React chat widget (shadcn/ui + Tailwind) designed for future embeddable use.

## What Was Built

- **Backend (NestJS)**  
  - Health, upload (PDF), conversations, messages, and chat modules.  
  - In-memory storage (conversations, messages, read status) behind a clear service layer so it can be swapped for a DB later.  
  - OpenAI integration: create vector store, upload PDF, poll until indexing completes, then answer questions via Responses API + `file_search`.  
  - Endpoints: `GET /api/health`, `POST /api/upload-pdf`, `POST/GET /api/conversations`, `GET/POST /api/conversations/:id/messages`, `POST /api/messages/:id/read`, `PATCH /api/messages/:id/status`, `POST /api/chat`.

- **Frontend (React + Vite)**  
  - Reusable chat widget: `ChatWidget` → `ChatShell` → `ChatHeader`, `ChatBody`, `ChatFooter`.  
  - Component set: `MessageList`, `MessageItem`, `UserMessage`, `AssistantMessage`, `AudioMessage`, `FileAttachmentPreview`, `UploadButton`, `AudioRecorderButton`, `TextInput`, `SendButton`, `TypingIndicator`, `EmptyState`, `ReadStatusIndicator`, `PdfUploadPrompt`.  
  - Context + reducer for widget/chat state (conversations, messages, sending, attachments, audio, open/collapsed, config, theme).  
  - Hooks: `useChatWidget`, `useChatWidgetContext`, `useConversations`, `useMessages`, `useSendMessage`, `useReadStatus`, `useAudioRecorder`.  
  - Config and theme types prepared for future `tenantId` / `secretId` and embed script (`window.ChatWidget.init`).  
  - PDF upload UI in the empty state; health check to see if a PDF is already indexed.

## Folder Structure

```
apps/
  backend/
    src/
      main.ts
      app/
        app.module.ts
        common/filters/
        config/env.ts
        health/
        openai/
        upload/
        conversations/
        messages/
        chat/
        storage/
  chat-widget/
    src/
      app/
        components/   # chat-widget, chat-shell, chat-header, chat-body, chat-footer, message-list, ...
        context/      # ChatWidgetProvider, chat-widget.context.ts, chat-widget.reducer.ts
        hooks/        # useChatWidget, useConversations, useMessages, useSendMessage, useReadStatus, useAudioRecorder
        services/     # api, upload, conversations, messages, ai-chat
        config/       # widget-config, default-widget-config, theme
        types/        # chat, widget, theme, message, conversation, attachments
        utils/
        lib/shadcn.ts
        App.tsx
        main.tsx
      components/ui/  # button, input, scroll-area
      styles.css
```

## Environment Variables

- **Backend** (see `.env.example`):
  - `PORT` – default `3001`
  - `CORS_ORIGIN` – e.g. `http://localhost:5173`
  - `OPENAI_API_KEY` – required for upload and chat

- **Frontend** (optional):
  - `VITE_API_BASE_URL` – defaults to `/api` (Vite proxy to backend in dev)

## Install and Run

```bash
# 1. Install dependencies (from repo root)
npm install

# 2. Copy env and set OPENAI_API_KEY
cp .env.example .env
# Edit .env and set OPENAI_API_KEY=sk-your-key

# Backend only (port 3001) – builds then runs
npm run start:backend
# or: npx nx run backend:serve

# Frontend only (Vite, port 5173)
npm run start:chat-widget
# or: npx nx run chat-widget:dev

# Both for local MVP testing (one command)
npm run start:all
# or: npx nx run start-all:all
```

**Exact commands:**

| What              | Command                          |
|-------------------|----------------------------------|
| Install           | `npm install`                    |
| Backend           | `npx nx run backend:serve`        |
| Frontend          | `npx nx run chat-widget:dev`     |
| Both (parallel)   | `npx nx run start-all:all`       |

## Upload and Chat Flow

1. Open the chat widget; if no PDF is indexed, the empty state shows “Upload a PDF to get started”.
2. User selects a PDF → `POST /api/upload-pdf` (multipart, field `file`) → backend creates/uses a vector store, uploads file, polls until indexing completes.
3. User types a message and sends → if no conversation exists, frontend creates one via `POST /api/conversations`, then `POST /api/conversations/:id/messages` (user message) and `POST /api/chat` (AI reply using file_search over the PDF).
4. Answers are grounded in the PDF; if not found, the assistant says it could not find the answer in the document.

## Context / Provider / Theme / Config

- **ChatWidgetProvider** holds full widget state (conversations, messages, sending, attachments, recorded audio, open/collapsed, config, theme) and exposes actions (addMessage, setMessages, createConversation, setActiveConversation, loadConversations, loadMessages, setLoading, setSending, toggleCollapse, closeWidget, openWidget, setSelectedAttachments, removeSelectedAttachment, clearSelectedAttachments, setRecordedAudio, clearRecordedAudio, updateConfig, updateTheme).
- **Config** supports `apiBaseUrl`, `title`, `subtitle`, `logoUrl`, `defaultOpen`, `allowFileAttachments`, `allowAudioMessages`, `theme`, and placeholders for `tenantId` and `secretId` for future embed.
- **Theme** supports primaryColor, borderRadius, and other keys; resolved with defaults and overridable per tenant later.

## Hooks

- **useConversations** – create, list, set active conversation.  
- **useMessages** – load messages by conversation.  
- **useSendMessage** – send text/attachments/audio, call backend, update context, trigger AI flow.  
- **useReadStatus** – mark as read, derive read state for UI.  
- **useAudioRecorder** – MediaRecorder-based recording and preview.  
- **useChatWidget** – aggregates context + these hooks.

## In-Memory APIs and Read Status

- Conversations and messages are stored in memory in `StorageService`; controllers use services only, so persistence can be replaced without changing API contracts.
- Read status: `POST /api/messages/:id/read` and `PATCH /api/messages/:id/status`; message model includes `status`, `readAt`, `isRead`. Frontend shows `ReadStatusIndicator` and uses `useReadStatus` to mark read and reflect state.

## Current Limitations

- Persistence is in-memory only; backend is structured for a future DB.
- No real embed script bundle or CDN; code is structured for `window.ChatWidget.init({ target, tenantId, secretId, theme })`.
- `tenantId` / `secretId` are passed through but not used for multi-tenant or auth logic.
- Attachments in messages are metadata-only in this phase.
- Audio: recording and UI are in place; backend stores audio metadata; full audio processing can be added later.

## Prepared for Future

- Embeddable script usage (config shape and init contract).
- External config injection and theme overrides.
- `tenantId`-based customization and `secretId`-based initialization.
- Database-backed storage (service/controller split and DTOs ready).

## Notifications (minimized / closed widget)

When the widget is **collapsed** or **closed**, new assistant messages are counted as unread. The UI shows:

- **Collapsed:** A notification badge in the header with the unread count.
- **Closed:** A floating **ChatLauncher** button with an unread badge; clicking it opens the widget.

When the user **opens** or **expands** the widget, the unread count is cleared and the badge disappears. Only assistant messages contribute to unread; the logic is in the context (`incrementUnread`, `clearUnread`, `handleIncomingAssistantMessage`, `markVisibleMessagesAsRead`) and is ready for future live/websocket updates.

## Audio UX

- **AudioMessage:** WhatsApp-style bubble with play/pause, current time, duration, and a bar-style progress visualization. User vs assistant messages use different visual styles (blue vs grey). When no playable URL is available, a “Voice message” placeholder is shown.
- **RecordedAudioPreview:** Before sending, the user can play the recording, discard it, or send it from a dedicated preview strip in the footer.
- **Recording flow:** Clear “Recording…” state with a red pulse indicator; after stopping, the preview appears with play, discard, and send.
- **Hooks:** `useAudioPlayback` drives playback/seek; `useAudioRecorder` handles recording. Waveform UI is a static bar layout; real waveform data can be wired in later.

## Future work (audio & notifications)

- Real-time notifications (e.g. WebSocket) and server-driven “new message” events.
- Backend storage/URLs for audio so sent messages can be played back.
- Actual waveform data for sent/recorded audio.
- Optional sound for new messages when the widget is minimized.

## .gitignore (root)

The root `.gitignore` is set up for GitHub and covers:

- **Dependencies:** `node_modules/`
- **Build:** `dist/`, `build/`, NX cache (`.nx/cache`, `.nx/workspace-data`)
- **Env:** `.env` and variants (`.env.local`, etc.); `.env.example` is **not** ignored
- **Logs / temp:** `logs/`, `*.log`, `tmp/`, `temp/`, `uploads/`
- **Testing:** `coverage/`
- **IDE/OS:** `.idea/`, `.vscode/`, `.DS_Store`
- **Package manager:** `.npm`, `.yarn`, `.pnpm-store/`

Source, config files (e.g. `tsconfig`, `nx.json`), and `.env.example` are committed.

## Intentionally Deferred

- Real script bundle and CDN distribution.  
- Full `secretId` / auth and `tenantId` config lookup.  
- Persistent database.  
- Deeper attachment handling (e.g. upload and store files).  
- Full audio pipeline on the backend (beyond metadata).
