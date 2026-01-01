-- Create Database
CREATE DATABASE IF NOT EXISTS beauty_parlour;
USE beauty_parlour;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services Table
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    duration VARCHAR(50), -- e.g. "30 mins", "1 hour"
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(50) NOT NULL, -- Hair, Skin, Bridal, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    service_id INT NOT NULL,
    booking_date DATE NOT NULL,
    booking_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Insert Demo Admin
-- Password is 'admin123' hashed (using generic placeholder, script should handle hashing or I insert a known hash)
-- For demo purposes, let's assume we use password_hash('admin123', PASSWORD_DEFAULT) in PHP.
-- Here I'll use a placeholder and we can update it via a script or just register via the app.
INSERT INTO users (full_name, email, phone, password, role) VALUES 
('Admin User', 'admin@beauty.com', '1234567890', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'); 
-- The hash above is for 'password' (standard laravel fake hash), let's use a known hash for 'admin123' if possible or rely on registration.
-- Actually, let's insert a user as well.
INSERT INTO users (full_name, email, phone, password, role) VALUES 
('Jane Doe', 'jane@example.com', '0987654321', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- Insert Demo Services
INSERT INTO services (name, description, duration, price, category) VALUES 
('Haircut & Styling', 'Professional haircut and styling by experts.', '45 mins', 50.00, 'Hair Care'),
('Hair Coloring', 'Full hair coloring with premium products.', '2 hours', 120.00, 'Hair Care'),
('Spa Hair Treatment', 'Deep conditioning spa treatment for hair.', '1 hour', 80.00, 'Hair Care'),
('Gold Facial', 'Rejuvenating gold facial for glowing skin.', '1 hour', 70.00, 'Skin Care'),
('Anti-Tan Cleanup', 'Removes tan and refreshes skin.', '30 mins', 40.00, 'Skin Care'),
('Bridal Makeup Premium', 'Complete bridal makeup package.', '3 hours', 300.00, 'Bridal Makeup'),
('Party Makeup', 'Glamorous makeup for parties.', '1 hour', 80.00, 'Party Makeup'),
('Gel Manicure', 'Long-lasting gel nail polish.', '45 mins', 35.00, 'Nail Services'),
('Full Body Massage', 'Relaxing Swedish massage.', '1 hour', 90.00, 'Massage & Spa'),
('Men\'s Grooming Package', 'Haircut, shave, and facial for men.', '1 hour', 60.00, 'Men\'s Grooming');

-- Insert Demo Bookings
INSERT INTO bookings (user_id, service_id, booking_date, booking_time, status) VALUES 
(2, 1, '2023-11-01', '10:00:00', 'completed'),
(2, 4, '2023-11-05', '14:00:00', 'confirmed');
