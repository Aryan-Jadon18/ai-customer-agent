# AI Customer Support Agent — Claude Guide

## Project Overview
Node.js/Express backend for a Shopify AI customer support SaaS. Uses OpenAI `gpt-4o-mini` to answer customer questions and handle order status queries, with MySQL for conversation persistence and Shopify OAuth for real order data.

## Architecture

```
backend/
├── server.js                      # Entry point — mounts routes, creates stores table on boot
├── routes/
│   ├── chatRoutes.js              # POST /api/chat, GET /health
│   └── authRoutes.js             # GET /auth/shopify, GET /auth/callback
├── controllers/
│   ├── chatController.js          # Orchestrates chat flow + order branching logic
│   └── authController.js         # Shopify OAuth: redirect + token exchange
├── services/
│   ├── aiService.js               # OpenAI API calls (gpt-4o-mini, max_tokens: 100)
│   └── orderService.js            # Real Shopify order fetch via API
├── models/dbModels.js             # All MySQL query functions (conversations, messages, stores)
├── utils/orderUtils.js            # Order ID/keyword extraction from messages
└── config/
    ├── db.js                      # MySQL connection pool (mysql2)
    └── init.sql                   # Schema for conversations + messages (run once manually)
```

## Key Request Flow — POST /api/chat

```
Request: { storeId, message, customer: { email, name } }

1. Get or create conversation in DB
2. Save user message to DB
3. extractOrderInfo(message, email)
   ├── isOrderQuery=true + orderId exists
   │     → getOrderDetails(orderId, email, storeId)  ← real Shopify API
   │     → orderData found    → generateResponse(message, orderData)
   │     → orderData null     → "I couldn't find your order. Please check your order ID or email."
   ├── isOrderQuery=true + no orderId
   │     → (no AI call) "Please share your order ID or the email used for the order so I can check."
   └── isOrderQuery=false
         → generateResponse(message, null)  ← AI handles normally
4. Save AI response to DB
5. Return { reply }
```

## Shopify OAuth Flow

```
GET /auth/shopify?shop=store.myshopify.com
  → redirects to Shopify consent screen

GET /auth/callback?shop=...&code=...
  → exchanges code for access_token
  → upserts store in DB (storeId = shop domain)
  → returns { success: true, shop }
```

## AI Configuration (aiService.js)
- Model: `gpt-4o-mini`
- `max_tokens: 100`
- Fallback (only on OpenAI error or empty response): `"Hi. What do you need help with?"`
- Order context injected into system prompt only when `orderData` is non-null
- System prompt enforces: short responses, no filler, no greetings, direct answers

## Database Schema
- `conversations(id, storeId, customerEmail, customerName, createdAt)` — unique per store+email
- `messages(id, conversationId, role, content, createdAt)` — all chat turns
- `stores(id, storeId, shop, accessToken, createdAt)` — created automatically on server boot via `ensureStoresTable()`
- Run `backend/config/init.sql` manually to create conversations + messages tables

## Environment (`backend/.env` — gitignored, never commit)
```
PORT=3000
OPENAI_API_KEY=...          # rotated — old key was leaked in git history
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=root
DB_NAME=saas
SHOPIFY_API_KEY=...
SHOPIFY_API_SECRET=...
SHOPIFY_SCOPES=read_orders
SHOPIFY_REDIRECT_URI=http://localhost:3000/auth/callback
```
`backend/.env.example` has safe placeholders and IS committed.

## Dev Commands (run from `backend/`)
```bash
npm start      # production
npm run dev    # nodemon watch mode
```

## Security Notes
- `backend/.env` is gitignored — confirmed never committed
- Old OpenAI key was committed in `.env.example` in early commits — key has been rotated
- `.env.example` previously in `.gitignore` by mistake — now fixed, it is committed as a template
- Shopify credentials live only in `backend/.env`

## Current State
- Shopify OAuth fully tested end-to-end with real dev store (`support-saas-ai.myshopify.com`)
- Real Shopify order fetching working — confirmed with order `#1001`
- `stores` table populated with real access token from OAuth
- Hallucination guard: AI never called for order queries without a valid orderId
- `axios` added as dependency for Shopify API calls
- Chat flow fully tested and working (cases: hello, help, order with ID, order without ID, order not found)
- ngrok used for local tunnel during dev (`ngrok http 3000`) — URL changes each session, update `.env` + Shopify app settings each time
- Shopify app: `support-saas-ai` on store `support-saas-ai.myshopify.com`
- Protected customer data access approved in Partner Dashboard (required for orders API)
- `deliveryDate` is hardcoded to `"2–5 business days"` — Shopify doesn't expose estimated delivery on basic plan
- Chat widget built and tested (`widget/`) — vanilla JS, no frameworks, connects to backend
- CORS enabled on backend (`cors` package) so widget can call API from file:// or any origin

## Widget (`widget/`)
- `chat.html` — test page, open directly in browser
- `chat.js` — all widget logic (toggle, send, display)
- `chat.css` — minimal styles
- Hardcoded `storeId` and customer in `chat.js` — update before deploying to a real store

## Next Steps (from roadmap)
- Add fulfillment + tracking to test orders so tracking link appears in responses
- See `saas_mvp_implementation_plan.txt` for full roadmap

## Conventions
- No TypeScript — plain JavaScript throughout
- No test files yet
- All DB queries in `models/dbModels.js` only
- AI prompt engineering in `services/aiService.js` only
- Shopify API version pinned to `2023-10` in orderService.js
