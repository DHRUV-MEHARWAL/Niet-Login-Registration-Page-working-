<?php
require_once "db_connect.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name     = trim($_POST['name']);
    $father   = trim($_POST['Fname']);
    $email    = trim($_POST['email']);
    $password = trim($_POST['password']);
    $contact  = trim($_POST['contact']);

    if (empty($name) || empty($father) || empty($email) || empty($password) || empty($contact)) {
        die("All fields are required.");
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Invalid email format.");
    }

    // Check if email already exists
    $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $check->bind_param("s", $email);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        echo "<script>
                alert('Email already registered!');
                window.location.href='UserRegistration.html';
              </script>";
        exit();
    }
    $check->close();

    // HASH PASSWORD (IMPORTANT)
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO users (name, father_name, email, password, contact) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $name, $father, $email, $hashed_password, $contact);

    if ($stmt->execute()) {
        echo "<script>
                alert('Registration Successful!');
                window.location.href='login.html';
              </script>";
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
}

$conn->close();
?>