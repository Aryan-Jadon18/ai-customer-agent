# Backend (Node.js + Express)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

Copy `.env.example` to `.env` and add your OpenAI API key:

```bash
cp .env.example .env
```

Edit `.env` and set `OPENAI_API_KEY=your_actual_api_key`.

## Run

1. Start server:

```bash
npm start
```

2. Health check:

```bash
curl http://localhost:3000/health
```

3. Test chat API:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"storeId":"test","message":"hello","customer":{"email":"test@example.com","name":"Test User"}}'
```
