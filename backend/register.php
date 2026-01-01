<?php
include 'cors.php';
include 'db_connect.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (!isset($data->full_name) || !isset($data->email) || !isset($data->password)) {
        echo json_encode(['success' => false, 'message' => 'Missing required fields']);
        exit;
    }

    $full_name = $data->full_name;
    $email = $data->email;
    $phone = $data->phone ?? '';
    $password = $data->password;
    // Default role is user, but allow passing it for demo purposes if needed, though usually admin is pre-seeded.
    // Let's stick to 'user' for registration, or check if provided.
    $role = isset($data->role) && in_array($data->role, ['admin', 'user']) ? $data->role : 'user';

    // Check if email exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        exit;
    }

    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)");
    if ($stmt->execute([$full_name, $email, $phone, $hashed_password, $role])) {
        echo json_encode(['success' => true, 'message' => 'Registration successful']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration failed']);
    }
}
?>
