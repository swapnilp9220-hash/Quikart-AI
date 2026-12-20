# QUICKKART API

Base URL: `http://localhost:5000/api`

## Authentication

- `POST /auth/register` `{name,email,password,phone,address}`
- `POST /auth/login` `{email,password}`
- `GET /auth/me` — Bearer token

## Products

- `GET /products?search=&category=`
- `GET /products/:id`
- `POST /products` — admin
- `PUT /products/:id` — admin
- `DELETE /products/:id` — admin
- `GET /categories`

## Cart

- `GET /cart` — Bearer token
- `POST /cart` `{productId,quantity}` — Bearer token
- `PUT /cart/:productId` `{quantity}` — Bearer token
- `DELETE /cart/:productId` — Bearer token

## Orders

- `POST /orders` `{address}` — Bearer token
- `GET /orders/my-orders` — Bearer token
- `GET /orders/:id` — Bearer token
- `PATCH /orders/:id/cancel` — Bearer token

## Admin

- `GET /admin/dashboard` — admin
- `GET /admin/orders` — admin
- `PATCH /admin/orders/:id/status` `{status}` — admin

## AI assistant

- `POST /agent/chat` `{message}` — Bearer token

The demo response is labelled when `OPENAI_API_KEY` is not configured.
