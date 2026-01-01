<?php
include 'cors.php';
include 'db_connect.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $service_id = $_GET['service_id'] ?? null;
    
    if (!$service_id) {
        echo json_encode([]);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT r.*, u.full_name 
        FROM reviews r 
        JOIN users u ON r.user_id = u.id 
        WHERE r.service_id = ? 
        ORDER BY r.created_at DESC
    ");
    $stmt->execute([$service_id]);
    $reviews = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode($reviews ?: []);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    $data = json_decode(file_get_contents("php://input"));
    
    if (!isset($data->service_id) || !isset($data->rating)) {
        echo json_encode(['success' => false, 'message' => 'Missing fields']);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO reviews (user_id, service_id, rating, comment) VALUES (?, ?, ?, ?)");
    if ($stmt->execute([$_SESSION['user_id'], $data->service_id, $data->rating, $data->comment ?? ''])) {
        echo json_encode(['success' => true, 'message' => 'Review submitted']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to submit review']);
    }
}
?>
