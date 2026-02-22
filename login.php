<?php
session_start();
require_once "db_connect.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email    = trim($_POST['email']);
    $password = trim($_POST['password']);

    if (empty($email) || empty($password)) {
        die("All fields are required.");
    }

    $stmt = $conn->prepare("SELECT id, name, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {

        $user = $result->fetch_assoc();

        if (password_verify($password, $user['password'])) {

            // Create session
            $_SESSION['user_id']   = $user['id'];
            $_SESSION['user_name'] = $user['name'];

            // Redirect to styled Welcome page
            header("Location: Welcome.php");
            exit();

        } else {
            echo "<script>
                    alert('Invalid Password!');
                    window.location.href='login.html';
                  </script>";
        }

    } else {
        echo "<script>
                alert('Email not registered!');
                window.location.href='login.html';
              </script>";
    }

    $stmt->close();
}

$conn->close();
?>