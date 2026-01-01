<?php
include 'db_connect.php';

try {
    // Enable error reporting
    error_reporting(E_ALL);
    ini_set('display_errors', 1);

    // Create Tables if not exist
    $conn->exec("
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            full_name VARCHAR(100) NOT NULL,
            email VARCHAR(100) NOT NULL UNIQUE,
            phone VARCHAR(20) NOT NULL,
            password VARCHAR(255) NOT NULL,
            role ENUM('admin', 'user') DEFAULT 'user',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS services (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT,
            duration VARCHAR(50),
            price DECIMAL(10, 2) NOT NULL,
            category VARCHAR(50) NOT NULL,
            image_url VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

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

        CREATE TABLE IF NOT EXISTS reviews (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            service_id INT NOT NULL,
            rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
            comment TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
        );
    ");
    echo "Tables checked/created successfully.<br>";

    // Clear existing data to ensure clean slate (optional, but good for 'fake data' request)
    $conn->exec("SET FOREIGN_KEY_CHECKS = 0");
    $conn->exec("TRUNCATE TABLE users");
    $conn->exec("TRUNCATE TABLE services");
    $conn->exec("TRUNCATE TABLE bookings");
    $conn->exec("TRUNCATE TABLE reviews");
    $conn->exec("SET FOREIGN_KEY_CHECKS = 1");
    echo "Tables truncated for fresh seeding.<br>";

    // Seed Users
    $password = password_hash('password', PASSWORD_DEFAULT);
    $users = [
        ['Admin User', 'admin@beauty.com', '1234567890', 'admin'],
        ['Jane Doe', 'jane@example.com', '0987654321', 'user'],
        ['Alice Smith', 'alice@example.com', '1112223333', 'user'],
        ['Bob Johnson', 'bob@example.com', '4445556666', 'user'],
        ['Emma Wilson', 'emma@example.com', '7778889999', 'user'],
        ['Michael Brown', 'michael@example.com', '0001112222', 'user']
    ];

    $stmt = $conn->prepare("INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)");
    foreach ($users as $u) {
        $stmt->execute([$u[0], $u[1], $u[2], $password, $u[3]]);
    }
    echo "Users seeded.<br>";

    // Seed Services
    $services = [
        ['Haircut & Styling', 'Professional haircut and styling by experts.', '45 mins', 50.00, 'Hair Care', 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Hair Coloring', 'Full hair coloring with premium products.', '2 hours', 120.00, 'Hair Care', 'https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Spa Hair Treatment', 'Deep conditioning spa treatment for hair.', '1 hour', 80.00, 'Hair Care', 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Gold Facial', 'Rejuvenating gold facial for glowing skin.', '1 hour', 70.00, 'Skin Care', 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Anti-Tan Cleanup', 'Removes tan and refreshes skin.', '30 mins', 40.00, 'Skin Care', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Bridal Makeup Premium', 'Complete bridal makeup package.', '3 hours', 300.00, 'Bridal Makeup', 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Party Makeup', 'Glamorous makeup for parties.', '1 hour', 80.00, 'Party Makeup', 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Gel Manicure', 'Long-lasting gel nail polish.', '45 mins', 35.00, 'Nail Services', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Full Body Massage', 'Relaxing Swedish massage.', '1 hour', 90.00, 'Massage & Spa', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Men\'s Grooming Package', 'Haircut, shave, and facial for men.', '1 hour', 60.00, 'Men\'s Grooming', 'https://images.unsplash.com/photo-1593702295094-aea202823b68?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Balayage Highlights', 'Hand-painted highlights for a natural look.', '2.5 hours', 180.00, 'Hair Care', 'https://images.unsplash.com/photo-1519415943484-9fa18778a0e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Keratin Treatment', 'Smooth and strengthen hair with keratin.', '2 hours', 200.00, 'Hair Care', 'https://images.unsplash.com/photo-1604014239543-f9cae7679d64?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Scalp Detox', 'Deep cleanse to remove buildup and refresh scalp.', '45 mins', 55.00, 'Hair Care', 'https://images.unsplash.com/photo-1519741491156-43c7f4c2f2aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Deep Cleansing Facial', 'Purifying facial for clear, radiant skin.', '1 hour', 85.00, 'Skin Care', 'https://images.unsplash.com/photo-1556228724-4b1d432a1e9b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Hydrating Facial', 'Restores moisture for dehydrated skin.', '1 hour', 75.00, 'Skin Care', 'https://images.unsplash.com/photo-1599050751794-0b69c5d687b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Microdermabrasion', 'Exfoliation to refine texture and tone.', '45 mins', 95.00, 'Skin Care', 'https://images.unsplash.com/photo-1604881991665-10fbf3b988a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Eyebrow Shaping & Tint', 'Define and enhance brows.', '30 mins', 30.00, 'Brows & Lashes', 'https://images.unsplash.com/photo-1580130719553-cab6f7f6d0fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Lash Lift & Tint', 'Lift and tint for natural lashes.', '1 hour', 65.00, 'Brows & Lashes', 'https://images.unsplash.com/photo-1550791975-731f4d8d6fd0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Classic Eyelash Extensions', 'Natural-looking lash extensions.', '2 hours', 120.00, 'Brows & Lashes', 'https://images.unsplash.com/photo-1594695637443-8c5cbd876b51?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Full Body Waxing', 'Comprehensive waxing from head to toe.', '1.5 hours', 100.00, 'Waxing', 'https://images.unsplash.com/photo-1582721861565-6c90b7f0a6c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Brazilian Wax', 'Smooth results with premium wax.', '45 mins', 55.00, 'Waxing', 'https://images.unsplash.com/photo-1542834369-f10ebf06ca4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Underarm Wax', 'Quick and effective underarm waxing.', '20 mins', 20.00, 'Waxing', 'https://images.unsplash.com/photo-1604908176333-3673d5b6bfc2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Pedicure Spa', 'Relaxing pedicure with scrub and massage.', '1 hour', 45.00, 'Nail Services', 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Acrylic Extensions', 'Durable acrylic nail extensions.', '2 hours', 90.00, 'Nail Services', 'https://images.unsplash.com/photo-1613156102740-4c03372dc90d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Hot Stone Massage', 'Warm stones to melt muscle tension.', '1.5 hours', 120.00, 'Massage & Spa', 'https://images.unsplash.com/photo-1520975916090-3105956dac38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Aromatherapy Massage', 'Essential oils for deep relaxation.', '1 hour', 95.00, 'Massage & Spa', 'https://images.unsplash.com/photo-1520975773413-3640f4f0c5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Body Scrub & Polish', 'Exfoliating scrub for smooth skin.', '1 hour', 85.00, 'Body Treatments', 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Detox Body Wrap', 'Purifying wrap to tone and firm.', '1.5 hours', 140.00, 'Body Treatments', 'https://images.unsplash.com/photo-1527377663-1e01b3a53c58?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Grooming Deluxe', 'Haircut, shave, head massage.', '1.5 hours', 85.00, 'Men\'s Grooming', 'https://images.unsplash.com/photo-1511192336575-5c6c6b70f015?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Beard Trim & Shape', 'Precision beard styling.', '30 mins', 25.00, 'Men\'s Grooming', 'https://images.unsplash.com/photo-1522335789203-5c63b5fbbf16?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Makeup Trial', 'Trial session to finalize bridal look.', '1.5 hours', 100.00, 'Bridal Makeup', 'https://images.unsplash.com/photo-1517935706615-2717063c2225?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'],
        ['Sangeet Party Makeup', 'Festive makeup for sangeet events.', '1.5 hours', 120.00, 'Party Makeup', 'https://images.unsplash.com/photo-1519741491156-43c7f4c2f2aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60']
    ];

    $insertService = $conn->prepare("INSERT INTO services (name, description, duration, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)");
    foreach ($services as $s) {
        $insertService->execute($s);
    }
    echo "Services seeded.<br>";

    // Get IDs
    $userIds = $conn->query("SELECT id FROM users WHERE role = 'user'")->fetchAll(PDO::FETCH_COLUMN);
    $serviceIds = $conn->query("SELECT id FROM services")->fetchAll(PDO::FETCH_COLUMN);

    // Seed Bookings
    $statuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    $stmtBooking = $conn->prepare("INSERT INTO bookings (user_id, service_id, booking_date, booking_time, status) VALUES (?, ?, ?, ?, ?)");
    
    // Generate 50 random bookings over the last 30 days
    for ($i = 0; $i < 50; $i++) {
        $uid = $userIds[array_rand($userIds)];
        $sid = $serviceIds[array_rand($serviceIds)];
        $date = date('Y-m-d', strtotime('-' . rand(0, 30) . ' days'));
        $time = rand(9, 18) . ':00:00';
        $status = $statuses[array_rand($statuses)];
        
        $stmtBooking->execute([$uid, $sid, $date, $time, $status]);
    }
    echo "Bookings seeded.<br>";

    // Seed Reviews
    $comments = [
        "Amazing service! Highly recommended.",
        "Good experience but could be better.",
        "Loved the atmosphere and the staff was very friendly.",
        "Not satisfied with the result.",
        "Best beauty parlour in town!",
        "Very professional and clean.",
        "Will definitely come back.",
        "A bit expensive but worth it.",
        "Average service.",
        "Absolutely fantastic work!"
    ];

    $stmtReview = $conn->prepare("INSERT INTO reviews (user_id, service_id, rating, comment) VALUES (?, ?, ?, ?)");

    // Generate 15 random reviews
    for ($i = 0; $i < 15; $i++) {
        $uid = $userIds[array_rand($userIds)];
        $sid = $serviceIds[array_rand($serviceIds)];
        $rating = rand(3, 5); // Bias towards good ratings
        if (rand(0, 10) > 8) $rating = rand(1, 3); // Occasional bad rating
        $comment = $comments[array_rand($comments)];

        $stmtReview->execute([$uid, $sid, $rating, $comment]);
    }
    echo "Reviews seeded.<br>";

    echo "Database seeding completed successfully!";

} catch(PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
