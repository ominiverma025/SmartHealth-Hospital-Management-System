# SmartHealth – AI-Driven Hospital Management System

Monorepo with backend (Express/MongoDB) and frontend (React + Tailwind + Vite). Includes JWT auth and an AI assistant with OpenAI or mock fallback.

## Setup

### Backend
1. cd backend
2. Create .env:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smarthealth
JWT_SECRET=replace_this
OPENAI_API_KEY=your_key_optional
```
3. npm install
4. npm run dev

### Frontend
1. cd frontend
2. Create .env:
```
VITE_API_BASE=http://localhost:5000
```
3. npm install
4. npm run dev

## Deployment
- Backend: Render using Node build, set env vars
- Frontend: Vercel, set VITE_API_BASE to backend URL

## Notes
- AI uses OpenAI if OPENAI_API_KEY exists, else returns a safe mock response.


