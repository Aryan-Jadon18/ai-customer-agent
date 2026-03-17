Initially the SaaS is designed for shopify stores.
---
Week 1
Shopify OAuth integration
Database schema
Basic backend

Week 2
AI response engine
Knowledge base ingestion
Chat widget

Week 3
Admin dashboard
Human escalation
First internal testing
=============================================
Prompts:
---
1st: 
Create a Node.js + Express backend project structure using JavaScript (no TypeScript).

Folder structure:

/backend
  /controllers
  /routes
  /services
  /models
  /config
  server.js

Requirements:
- Use express
- Use dotenv
- Setup basic server in server.js
- Add JSON middleware
- Add a test route GET /health that returns "OK"

Keep code minimal and clean.

---

2nd:
Create a POST /api/chat route in Express.

Requirements:
- Accept JSON body:
  {
    "storeId": "string",
    "message": "string",
    "customer": {
      "email": "string",
      "name": "string"
    }
  }

- Create controller: chatController.js
- Route file: chatRoutes.js
- Return dummy response:
  {
    "reply": "This is a test AI response"
  }

- Connect route to server.js

Keep separation of routes and controllers.
---
Create an AI service using OpenAI API.

Requirements:
- Create /services/aiService.js
- Function: generateResponse(message)
- Use OpenAI API
- Prompt:
  "You are an ecommerce support agent. Answer clearly."

- Return AI-generated text

Update chatController:
- call generateResponse()
- return real AI reply instead of dummy

Use async/await and handle errors.
---
4th prompt:
Setup MySQL connection in Node.js.

Requirements:
- Create config/db.js
- Use mysql2 package
- Connect using environment variables

Create tables:
- conversations
- messages

Create model functions to:
- save user message
- save AI response

Update chatController:
- store both messages in DB
---
5th prompt: 
Enhance chat logic:

If message contains:
- "order"
- "tracking"
- "delivery"

Then:
- call mock function getOrderDetails()

Create service:
- /services/orderService.js

Return dummy order:
{
  orderId: "1234",
  status: "Shipped",
  delivery: "2 days"
}

Include this data in AI prompt.
---