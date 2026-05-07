# Lil Bot

Chatbot with Markdown-based training and LM Studio integration.

## Setup

### 1. Environment
Create `backend/.env`:
```env
TELEGRAM_BOT_TOKEN=your_token
LM_STUDIO_URL=http://localhost:1234/v1/chat/completions
PORT=3000
```

### 2. LM Studio
- Load a model in LM Studio.
- Enable the Local Server (port 1234).

### 3. Run
You can run both the backend and frontend with a single command from the root directory:
```bash
npm run dev
```

Alternatively, run them separately:
```bash
# Terminal 1 (Backend)
npm run dev -w backend

# Terminal 2 (Frontend)
npm run dev -w frontend
```

## Training
Edit `backend/src/training/knowledge.md` or use the Admin Panel at `http://localhost:5173/`.
The bot analyses if the user's question can be answered using ONLY the information in the knowledge base. If not, it refuses to answer.
