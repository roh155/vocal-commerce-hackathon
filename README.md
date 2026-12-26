# Vocal Commerce (Hackathon Project)

A full-stack e-commerce web application built during a hackathon. It features separate user authentication, product listing and details, image uploads via Cloudinary, a shopping cart, and an order confirmation flow.

---

## Features

- **User Authentication:** Register and login functionality with encrypted passwords (`bcrypt`)[cite: 7].
- **Product Management:** Add new products and browse detailed product pages (`AddProduct`, `ProductDetails`)[cite: 11].
- **Cloud Image Uploads:** Integrated with Cloudinary and Multer for product images[cite: 6].
- **Shopping Cart & Checkout:** Add items to the cart and complete orders with an order success page[cite: 11].
- **Responsive UI:** Built with React, Vite, and Tailwind CSS[cite: 11].

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Axios[cite: 11]
- **Backend:** Node.js, Express.js[cite: 4]
- **Database:** MongoDB (Mongoose)[cite: 4, 7]
- **Media Storage:** Cloudinary + Multer[cite: 6]

---

## Project Structure

```text
vocal-commerce-hackathon/
├── backend/
│   ├── config/
│   │   ├── cloudinary.js
│   │   └── db.js
│   ├── controllers/
│   │   ├── productController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── AddProduct.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── OrderSuccess.jsx
    │   │   ├── ProductDetails.jsx
    │   │   └── Register.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    └── vite.config.js
```
## 1. Clone the repository

- git clone [https://github.com/roh155/vocal-commerce-hackathon.git](https://github.com/roh155/vocal-commerce-hackathon.git)
- cd vocal-commerce-hackathon
## 2. Backend Setup

- cd backend
- npm install
## Create a .env file inside the backend/ folder and add:

# Code snippet
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret

## Start the backend server:


node server.js
## 3. Frontend Setup
Open a new terminal:

cd frontend
npm install
Create a .env file inside the frontend/ folder and add:

## Code snippet
VITE_API_URL=http://localhost:5000
## Start the frontend dev server:


npm run dev
# Author
Rohit Baheshwar — @roh155
