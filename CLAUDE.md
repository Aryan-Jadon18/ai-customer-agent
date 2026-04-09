# AI Customer Support Agent — Claude Guide

## Project Overview
Node.js/Express backend for a Shopify AI customer support chatbot. Uses OpenAI GPT-3.5-turbo to answer customer questions and handle order status queries, with MySQL for conversation persistence.

## Architecture

```
backend/
├── server.js              # Entry point — Express app + route mounting
├── routes/chatRoutes.js   # POST /api/chat, GET /health
├── controllers/chatController.js  # Request handler — orchestrates the flow
├── services/
│   ├── aiService.js       # OpenAI API calls
│   └── orderService.js    # Mock order data fetching
├── models/dbModels.js     # All MySQL query functions
├── utils/orderUtils.js    # Order ID/keyword extraction from messages
└── config/
    ├── db.js              # MySQL connection pool (mysql2)
    └── init.sql           # DB schema (conversations + messages tables)
```

## Key Request Flow
1. `POST /api/chat` receives `{ storeId, message, customer: { email, name } }`
2. Controller gets/creates conversation record in DB
3. Saves user message to DB
4. `orderUtils` checks message for order keywords + extracts numeric order ID
5. If order query → `orderService` fetches mock order details
6. `aiService` calls OpenAI with system prompt + order context
7. AI response saved to DB and returned to client

## Dev Commands (run from `backend/`)
```bash
npm start      # production
npm run dev    # nodemon watch mode
```

## Environment
Copy `backend/.env.example` to `backend/.env` and fill in:
- `OPENAI_API_KEY` — OpenAI API key
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` — MySQL credentials
- `PORT` — defaults to 3000

## Database Schema
- `conversations(id, store_id, customer_email, customer_name, created_at)`
- `messages(id, conversation_id, role, content, created_at)`
- Run `backend/config/init.sql` to initialize

## Current State & Planned Work
- See `saas_mvp_implementation_plan.txt` for the full SaaS roadmap
- See `shopify_ai_support_mvp_requirements.txt` for MVP requirements
- Order data is currently mocked in `orderService.js` — real Shopify API integration is a future milestone
- AI model: `gpt-4o-mini`, `max_tokens: 100`
- Single fallback response: `"Hi. What do you need help with?"` (used only when OpenAI fails or returns empty)
- Order context is injected into the system prompt only when `orderData` is non-null

## Conventions
- No TypeScript — plain JavaScript throughout
- No test files yet
- Environment config via dotenv only
- All DB queries live in `models/dbModels.js` — keep them there
- AI prompt engineering happens in `services/aiService.js`
