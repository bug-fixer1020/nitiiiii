<?php
include 'cors.php';
include 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (isset($_GET['id'])) {
        $stmt = $conn->prepare("SELECT * FROM services WHERE id = ?");
        $stmt->execute([$_GET['id']]);
        $service = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode($service);
    } else {
        $sql = "SELECT * FROM services";
        $params = [];
        
        if (isset($_GET['category'])) {
            $sql .= " WHERE category = ?";
            $params[] = $_GET['category'];
        }
        
        $stmt = $conn->prepare($sql);
        $stmt->execute($params);
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode($services);
    }
}

// Admin only operations
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    session_start();
    if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    if (strpos($contentType, 'multipart/form-data') !== false) {
        $name = $_POST['name'] ?? null;
        $description = $_POST['description'] ?? null;
        $duration = $_POST['duration'] ?? null;
        $price = $_POST['price'] ?? null;
        $category = $_POST['category'] ?? null;
        $image_url = $_POST['image_url'] ?? null;

        if (!$name || !$description || !$duration || !$price || !$category) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing required fields']);
            exit;
        }

        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
            $mime = mime_content_type($_FILES['image']['tmp_name']);
            if (!isset($allowed[$mime])) {
                http_response_code(400);
                echo json_encode(['success' => false, 'message' => 'Invalid image type']);
                exit;
            }
            if ($_FILES['image']['size'] > 5 * 1024 * 1024) {
                http_response_code(400);
                echo json_encode(['success' => false, 'message' => 'Image too large (max 5MB)']);
                exit;
            }

            $ext = $allowed[$mime];
            $dir = __DIR__ . '/uploads/services';
            if (!is_dir($dir)) {
                @mkdir($dir, 0775, true);
            }
            $filename = uniqid('svc_', true) . '.' . $ext;
            $target = $dir . '/' . $filename;

            if (!move_uploaded_file($_FILES['image']['tmp_name'], $target)) {
                http_response_code(500);
                echo json_encode(['success' => false, 'message' => 'Failed to save image']);
                exit;
            }

            $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
            $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
            $base = $protocol . '://' . $host;
            $image_url = $base . '/uploads/services/' . $filename;
        }

        if (!$image_url) {
            $image_url = 'https://via.placeholder.com/500x300?text=No+Image';
        }

        $stmt = $conn->prepare("INSERT INTO services (name, description, duration, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)");
        if ($stmt->execute([$name, $description, $duration, $price, $category, $image_url])) {
            echo json_encode(['success' => true, 'message' => 'Service added', 'image_url' => $image_url]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to add service']);
        }
    } else {
        $data = json_decode(file_get_contents("php://input"));
        $image_url = $data->image_url ?? 'https://via.placeholder.com/500x300?text=No+Image';
        $stmt = $conn->prepare("INSERT INTO services (name, description, duration, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)");
        if ($stmt->execute([$data->name, $data->description, $data->duration, $data->price, $data->category, $image_url])) {
            echo json_encode(['success' => true, 'message' => 'Service added']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to add service']);
        }
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    session_start();
    if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    $id = $_GET['id'];
    $stmt = $conn->prepare("DELETE FROM services WHERE id = ?");
    if ($stmt->execute([$id])) {
        echo json_encode(['success' => true, 'message' => 'Service deleted']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to delete service']);
    }
}
?>
