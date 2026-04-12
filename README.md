# Shopify AI Support Agent

**Automate customer support for your Shopify store using AI + real order data.**

Your customers ask questions. This agent answers them instantly — pulling live order data directly from your store, no hallucinations, no generic chatbot replies.

---

## Demo

![Chat Widget Demo](./assets/widget.png)
> *Widget running on a local test page*

---

## What It Does

A customer types "Where is my order?" on your storefront. The agent:

1. Detects it's an order query
2. Asks for the order ID if missing
3. Fetches the real order from Shopify
4. Responds in 1–2 sentences with the actual status

No fake data. No "I'll look into that for you." Just answers.

---

## Features

- **AI responses** — powered by GPT-4o-mini, short and direct
- **Real Shopify order data** — fetches live from your store via API
- **Hallucination guard** — AI never makes up order info it doesn't have
- **Smart order detection** — knows when a message is order-related
- **Chat widget** — floating button, drop-in on any storefront
- **Conversation history** — all messages stored in MySQL

---

## Try It Locally

### 1. Start the backend

```bash
cd backend
node server.js
```

You should see:
```
Server listening on http://localhost:3000
```

### 2. Open the chat widget

Open this file in your browser (double-click it):
```
widget/chat.html
```

### 3. Try these messages

| Message | Expected response |
|---|---|
| `Hello` | Asks what you need |
| `I need help` | Asks what kind of help |
| `Where is my order?` | Asks for order ID |
| `Where is my order 1001?` | Returns real order status from Shopify |

---

## Example Conversations

**Order query without ID:**
> Customer: "Where is my order?"
> Agent: "Please share your order ID or the email used for the order so I can check."

**Order query with ID:**
> Customer: "Where is my order 1001?"
> Agent: "Your order #1001 has been paid and is scheduled for delivery within 2–5 business days."

**General query:**
> Customer: "I need help"
> Agent: "Sure. Is this about an order, return, or product?"

---

## Setup

### For Developers

```bash
# Clone the repo
git clone <your-repo-url>
cd ai-customer-agent/backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Fill in your keys in .env

# Start server
node server.js
```

**Required `.env` values:**
```
OPENAI_API_KEY=
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
SHOPIFY_API_KEY=
SHOPIFY_API_SECRET=
SHOPIFY_REDIRECT_URI=
```

### For Store Owners

1. Install the app by visiting:
   ```
   https://YOUR_SERVER_URL/auth/shopify?shop=your-store.myshopify.com
   ```

2. Approve the permissions on Shopify

3. Add the widget to your storefront:
   ```html
   <script src="YOUR_SERVER_URL/widget/chat.js"></script>
   ```

---

## Tech Stack

- **Backend** — Node.js + Express
- **AI** — OpenAI GPT-4o-mini
- **Database** — MySQL
- **Shopify** — OAuth + Orders API
- **Widget** — Vanilla JS, no frameworks

---

## Screenshots

![Chat Widget](./assets/widget.png)
![Order Response](./assets/conversation.png)

---

## Want this on your store?

Reach out — happy to set it up.
