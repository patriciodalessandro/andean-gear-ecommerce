# Andean Gear — E-commerce Platform

Andean Gear is an e-commerce application focused on outdoor equipment, trekking gear and mountain apparel.

The project combines a REST API with server-rendered views, providing a functional product catalog and an interactive shopping cart with persistent data storage using MongoDB.

## Technologies

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Mongoose Paginate v2
- Handlebars
- JavaScript (ES6+)
- Fetch API
- Web Storage API (localStorage)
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

### User interface

- Server-rendered views using Handlebars.
- Paginated product catalog.
- Shopping cart persistence through MongoDB and localStorage.
- Interactive quantity controls.
- Manual quantity editing.
- Quantity validation and restoration of invalid inputs.
- Dynamic cart total calculation without page reloads when quantities change.
- Simulated checkout with user confirmation.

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

The product API supports the following optional query parameters:

| Parameter | Description | Default |
|---|---|---|
| `page` | Page number | `1` |
| `limit` | Products per page | `10` |
| `sort` | Price sorting (`asc` or `desc`) | No explicit sorting |
| `query` | Category or availability (`true` or `false`) | No filter |

Example:

`GET /api/products?page=1&limit=5&sort=asc&query=trekking`

## Application Views

| Route | Description |
|---|---|
| `/` | Home page |
| `/products` | Paginated product catalog |
| `/carts/:cid` | Shopping cart details and management |

## Installation

### Requirements

- Node.js
- npm
- MongoDB database

### Setup

1. Clone the repository:

   `git clone https://github.com/patriciodalessandro/andean-gear-ecommerce.git`

2. Enter the project directory:

   `cd andean-gear-ecommerce`

3. Install dependencies:

   `npm install`

4. Create a `.env` file based on `.env.example`.

5. Configure the MongoDB connection using the `MONGO_URL` environment variable.

6. Start the application:

   `npm start`

The application runs locally at `http://localhost:8080`.

Products can be created through the product API to populate an initially empty database.

## Testing

The REST API has been manually tested using Postman.

The user interface has been manually tested in the browser, including product pagination, cart persistence, quantity updates, input validation, total calculation, product removal and simulated checkout.

## Project Status

The core functionality is complete.

This project was developed as the final project for the Backend I course at Coderhouse and extended with additional shopping cart and user interface functionality.

The checkout process is a simulation. It does not process payments, create orders or update inventory.

## Roadmap

- [x] Product CRUD operations
- [x] MongoDB persistence
- [x] Pagination, filtering and sorting
- [x] Shopping cart management
- [x] Product population
- [x] Product catalog views
- [x] Shopping cart views
- [x] Dynamic quantity controls
- [x] Dynamic cart total calculation
- [x] Simulated checkout
- [ ] Responsive design and visual improvements
- [ ] User authentication and authorization
- [ ] Automated testing
- [ ] Checkout and order management
- [ ] Production deployment