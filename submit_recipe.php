<?php
// Database connection
$conn = new mysqli("localhost", "root", "", "cookbook_db");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get POST data
$title = $_POST['title'];
$category = $_POST['category'];
$description = $_POST['description'];

// Handle image upload
$image = $_FILES['image'];
$target_dir = "Pictures/";
$target_file = $target_dir . basename($image["name"]);

if(move_uploaded_file($image["tmp_name"], $target_file)) {
    // Insert recipe into database
    $stmt = $conn->prepare("INSERT INTO recipes (title, category, description, image_url) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $title, $category, $description, $target_file);
    $stmt->execute();

    echo "<p>Recipe uploaded successfully! <a href='main.html'>Go back to home</a></p>";
} else {
    echo "Sorry, there was an error uploading your image.";
}

$conn->close();
?>
