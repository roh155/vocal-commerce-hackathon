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
