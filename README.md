# BeenBeauty - Professional Beauty Parlour Website

Full-stack beauty parlour management system using React, Vite, Tailwind CSS (Frontend) and PHP, MySQL (Backend).

## Setup Instructions

### 1. Database Setup (XAMPP)
1. Start **Apache** and **MySQL** in XAMPP Control Panel.
2. Open [phpMyAdmin](http://localhost/phpmyadmin).
3. Create a new database named `beauty_parlour`.
4. Import the file `backend/database.sql` into the database.
   - This will create the tables and insert demo data.
   - **Alternative Seeding**: Visit `http://localhost:8000/seed.php` after starting the backend to ensure data exists.

### 2. Backend Setup
1. Move the `backend` folder to your XAMPP `htdocs` directory (e.g., `C:\xampp\htdocs\BeenBeauty\backend`).
   - OR run a local PHP server for testing:
     ```bash
     cd backend
     php -S localhost:8000
     ```
   **Note**: If you see `net::ERR_CONNECTION_REFUSED`, it means this server is not running.

2. Check `backend/db_connect.php` and ensure credentials match your MySQL setup (default: root, no password).
3. If you moved the backend to XAMPP, update the `API_URL` in `frontend/src/context/AuthContext.jsx` to:
   ```javascript
   const API_URL = 'http://localhost/BeenBeauty/backend';
   ```
   If using `php -S localhost:8000`, keep it as is.

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the browser at the provided URL (e.g., `http://localhost:5173`).

## Features
- **Authentication**: Login, Register, Logout (Session-based).
- **Roles**: Admin and User.
- **Admin Dashboard**: Manage Services (Add/Delete), Manage Bookings (Update Status).
- **User Dashboard**: View Bookings, Cancel Bookings, Profile.
- **Services**: View all services by category, Book appointments.
- **Animations**: Smooth fade-in and slide-up effects for a professional feel.

## Demo Credentials
- **Admin**: 
  - Email: `admin@beauty.com`
  - Password: `password`
- **User**: 
  - Email: `jane@example.com`
  - Password: `password`
