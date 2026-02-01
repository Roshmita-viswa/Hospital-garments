# Hospital Garments E-commerce App

Full-stack e-commerce application built with React, Node.js, Express, and MongoDB.

## Features
- **User Authentication**: Register & Login (JWT)
- **Product Management**: Admin can add/edit/delete products
- **Shopping Cart**: Database-backed cart management
- **Order System**: Checkout flow with address and payment selection
- **Payment**: UPI Payment Redirection (Google Pay, PhonePe, Paytm)

## Prerequisites
- Node.js installed
- MongoDB installed and running locally (`mongodb://localhost:27017`)

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to `backend/`:
   ```sh
   cd backend
   ```
2. Install dependencies (if not already done):
   ```sh
   npm install
   ```
3. Start the server (runs on port 5000):
   ```sh
   npm start
   ```
   *(Note: You might need to create an initial admin user manually or register a new user and manually update `isAdmin: true` in MongoDB to access Admin features).*

### 2. Frontend Setup
1. Open a **new** terminal and navigate to `frontend/`:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the React dev server:
   ```sh
   npm run dev
   ```
4. Open the link shown (usually `http://localhost:5173`).

## Usage Guide
1. **Register** a new account.
2. **Browse** products (You will need to login as Admin to add products first!).
   - To become Admin: Access your MongoDB database (e.g., via MongoDB Compass). Find the user in `users` collection and set `isAdmin: true`.
3. **Add to Cart**, proceed to Checkout.
4. **Pay**: Logic uses UPI deep-links. On mobile, this will open your UPI app. On desktop, simulate payment by clicking "Pay" and confirming the prompt.

## Project Structure
- `backend/` - Express API, Models, Controllers.
- `frontend/` - React Application (Vite).
