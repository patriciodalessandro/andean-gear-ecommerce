# Andean Gear — E-commerce Platform

Andean Gear is an e-commerce application focused on outdoor equipment, trekking gear and mountain apparel.

The project provides a REST API for product catalog and shopping cart management, using MongoDB for persistent data storage.

## Technologies

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Mongoose Paginate v2
- Handlebars
- Multer
- Git & GitHub

## Features

### Product management

- Create, retrieve, update and delete products.
- Product pagination.
- Filtering by category and availability.
- Price sorting in ascending or descending order.
- Dynamic pagination links.
- Product data validation.

### Shopping cart management

- Create and retrieve shopping carts.
- Add products to a cart.
- Update product quantities.
- Remove individual products.
- Replace the entire cart content.
- Clear shopping carts.
- Retrieve product details through Mongoose population.

## API Endpoints

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve products with pagination and filters |
| GET | `/api/products/:pid` | Retrieve a product by ID |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:pid` | Update a product |
| DELETE | `/api/products/:pid` | Delete a product |

### Shopping carts

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/carts` | Create a cart |
| GET | `/api/carts/:cid` | Retrieve a cart with product details |
| POST | `/api/carts/:cid/products/:pid` | Add a product |
| PUT | `/api/carts/:cid` | Replace cart content |
| PUT | `/api/carts/:cid/products/:pid` | Update product quantity |
| DELETE | `/api/carts/:cid/products/:pid` | Remove a product |
| DELETE | `/api/carts/:cid` | Clear a cart |

## Query Parameters

The product catalog supports the following optional query parameters:

| Parameter | Description | Default |
|---|---|---|
| `page` | Page number | `1` |
| `limit` | Products per page | `10` |
| `sort` | Price sorting (`asc` or `desc`) | No explicit sorting |
| `query` | Category or availability (`true` or `false`) | No filter |

Example:

`GET /api/products?page=1&limit=5&sort=asc&query=trekking`

## Installation

### Requirements

- Node.js
- npm
- MongoDB database

### Setup

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env` file based on `.env.example`.
4. Configure the MongoDB connection using the `MONGO_URL` environment variable.
5. Start the application using `npm start`.

The application runs locally at `http://localhost:8080`.

## Project Status

The REST API is implemented and has been manually tested using Postman.

Server-rendered views using Handlebars are currently under development.

## Roadmap

- [x] Product CRUD operations
- [x] MongoDB persistence
- [x] Pagination, filtering and sorting
- [x] Shopping cart management
- [x] Product population
- [ ] Product catalog views
- [ ] Shopping cart views
- [ ] User authentication and authorization
- [ ] Checkout and order management