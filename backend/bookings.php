<?php
include 'cors.php';
include 'db_connect.php';

session_start();

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // If admin, show all bookings. If user, show only theirs.
    if ($_SESSION['role'] === 'admin') {
        $sql = "SELECT b.*, s.name as service_name, u.full_name as user_name 
                FROM bookings b 
                JOIN services s ON b.service_id = s.id 
                JOIN users u ON b.user_id = u.id 
                ORDER BY b.booking_date DESC, b.booking_time DESC";
        $stmt = $conn->prepare($sql);
        $stmt->execute();
    } else {
        $sql = "SELECT b.*, s.name as service_name 
                FROM bookings b 
                JOIN services s ON b.service_id = s.id 
                WHERE b.user_id = ? 
                ORDER BY b.booking_date DESC, b.booking_time DESC";
        $stmt = $conn->prepare($sql);
        $stmt->execute([$_SESSION['user_id']]);
    }
    
    $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($bookings);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));
    
    if (!isset($data->service_id) || !isset($data->booking_date) || !isset($data->booking_time)) {
        echo json_encode(['success' => false, 'message' => 'Missing required fields']);
        exit;
    }
    
    $stmt = $conn->prepare("INSERT INTO bookings (user_id, service_id, booking_date, booking_time, status) VALUES (?, ?, ?, ?, 'pending')");
    if ($stmt->execute([$_SESSION['user_id'], $data->service_id, $data->booking_date, $data->booking_time])) {
        echo json_encode(['success' => true, 'message' => 'Booking created successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Booking failed']);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents("php://input"));
    
    // Only admin can update status freely, or user can cancel own
    // Assuming this endpoint is for status update mainly by admin
    // Or cancelling by user
    
    if (!isset($data->id) || !isset($data->status)) {
        echo json_encode(['success' => false, 'message' => 'Missing fields']);
        exit;
    }
    
    if ($_SESSION['role'] === 'admin') {
        $stmt = $conn->prepare("UPDATE bookings SET status = ? WHERE id = ?");
        if ($stmt->execute([$data->status, $data->id])) {
            echo json_encode(['success' => true, 'message' => 'Booking updated']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Update failed']);
        }
    } else {
        // User can only cancel their own pending booking
        if ($data->status === 'cancelled') {
             $stmt = $conn->prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND user_id = ?");
             if ($stmt->execute([$data->id, $_SESSION['user_id']])) {
                 echo json_encode(['success' => true, 'message' => 'Booking cancelled']);
             } else {
                 echo json_encode(['success' => false, 'message' => 'Failed to cancel']);
             }
        } else {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        }
    }
}
?>
