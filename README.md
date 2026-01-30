# 📦 Webhook Assignment - Node.js + NestJS

## Project Overview
Secure webhook receiver for order events with HMAC verification, DTO validation, idempotency, and scalable event handling.

## Folder Structure
src/
├─ orders/
│ ├─ order.service.ts
│ └─ order.store.ts
├─ webhook/
│ ├─ webhook.controller.ts
│ ├─ webhook.service.ts
│ ├─ webhook.dto.ts
│ └─ webhook.module.ts
├─ utils/logger.util.ts
├─ main.ts
└─ app.module.ts


## Installation
npm install
export WEBHOOK_SECRET=supersecret
npm run start:dev

Server runs on `http://localhost:6000`.

## Features
- **HMAC verification** using raw body
- **DTO validation** with class-validator
- **Idempotency** with eventId tracking
- **Map-based event handlers** for scalable order processing

## Example Request

curl --location 'http://localhost:6000/webhooks/provider-x
'
--header 'Content-Type: application/json'
--header 'X-Event-Type: order.created'
--header 'X-Signature: <HMAC_SIGNATURE>'
--data-raw '{"eventId":"evt_1","orderId":"ord_101","amount":1500,"currency":"INR","timestamp":1712345678}'


Response:
```json
{ "message": "Processed" }

How It Works

Controller receives headers + raw body

WebhookService verifies HMAC and parses JSON

Payload validated with WebhookDto

OrderService updates orders using map-based handlers

Duplicate events are ignored, unsupported events skipped

---

This is a **full, working, interview-ready NestJS webhook setup**. ✅  

If you want, I can also make a **flow diagram image** showing Controller → Service → OrderService → Orders store, so your README looks **very professional**.  

Do you want me to do that?
::contentReference[oaicite:0]{index=0}
