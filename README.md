# 🛒 eCommerce Backend API

A RESTful backend API for an eCommerce application built with **Node.js**, **Express.js**, and **MongoDB**.

This project allows users to manage products and shopping carts through a set of RESTful API endpoints with full CRUD operations.

---

# 🚀 Features

- Product Management (CRUD Operations)
- Shopping Cart Management
- MongoDB Database Integration
- RESTful API Architecture
- Express.js Server
- Mongoose ODM
- Environment Variables using Dotenv

---

# 🛠 Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Dotenv
- Nodemon
- Postman (API Testing)

---

# 📁 Project Structure

```text
ecommerce-backend/
│
├── controllers/
│   ├── productController.js
│   └── cartController.js
│
├── models/
│   ├── Product.js
│   └── Cart.js
│
├── routes/
│   ├── productRoutes.js
│   └── cartRoutes.js
│
├── app.js
├── db.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

# ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project folder

```bash
cd ecommerce-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Run the project

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

---

# 📌 API Endpoints

## 🛍 Products

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create a new product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

---

## 🛒 Carts

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/carts` | Create a new cart |
| GET | `/api/carts/:id` | Get cart by ID |
| POST | `/api/carts/:id` | Add product to cart |
| DELETE | `/api/carts/:id/:productId` | Remove product from cart |

---

# 📦 Example Product JSON

```json
{
  "name": "Samsung S25",
  "description": "Samsung smartphone",
  "price": 1000,
  "image": "s25.jpg",
  "category": "Phones",
  "stock": 15
}
```

---

# 🛒 Example Cart JSON

```json
{
  "products": [
    {
      "product": "PRODUCT_ID",
      "quantity": 2
    }
  ],
  "totalPrice": 2000
}
```

---

# ✅ HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK |
| 201 | Created |
| 404 | Not Found |
| 500 | Internal Server Error |

---

# 📮 API Testing

All API endpoints were tested successfully using **Postman**.

---

# 👩‍💻 Author

**Jody Ehab**

Backend Developer

---

# 📄 License

This project is created for educational purposes.

## Project Status
Completed eCommerce Backend API