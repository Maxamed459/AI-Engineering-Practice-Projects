# Somali Travel Chat (Frontend)

React + Vite chat interface for a Somali travel assistant. It talks to a Django REST Framework backend that calls the Groq API.

## How it works

```
React (this app)  ->  POST /api/chat/  ->  Django (DRF)  ->  Groq
```

- The backend is **stateless**. It remembers nothing.
- React keeps the chat history and sends it with every request (last 20 messages).
- History is saved in `localStorage`, so a page refresh does not lose the chat.
- No API key is in this app. The Groq key stays in Django only.

## Run it

You need Node.js 18 or newer.

```bash
npm install
cp .env.example .env     # optional: only if your backend is not at localhost:8000
npm run dev
```

Open http://localhost:5173

Start the Django backend first:

```bash
python manage.py runserver
```

## Backend contract

Request:

```json
POST /api/chat/
{ "messages": [ { "role": "user", "content": "..." } ] }
```

Response:

```json
{ "reply": "..." }
```

Your Django settings must allow this origin:

```python
CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]
```

## Project structure

```
src/
  main.jsx     entry point
  App.jsx      chat screen (UI)
  useChat.js   chat state, localStorage, send and retry
  api.js       fetch call to Django and error messages
  index.css    styles (light and dark)
```

## Build for production

```bash
npm run build
```

The files are in `dist/`. Set `VITE_API_URL` to your deployed backend before you build, and add your frontend address to `CORS_ALLOWED_ORIGINS` in Django.

## Ideas for next steps

- Streaming replies (words appear one by one)
- Save conversations in the Django database
- Rate limit message in the UI when you get a 429
- Tests with Vitest and React Testing Library
