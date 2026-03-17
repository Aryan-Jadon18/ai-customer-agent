# Backend (Node.js + Express)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set up MySQL database:

- Install MySQL server
- Create a database user and database
- Run the SQL script to create tables:

```bash
mysql -u your_user -p < config/init.sql
```

3. Set up environment variables:

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env` with your values:
- `OPENAI_API_KEY`
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`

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
