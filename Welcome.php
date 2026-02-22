<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: login.html");
    exit();
}

$userName = htmlspecialchars($_SESSION['user_name']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Welcome | NIET Greater Noida</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="Welcome.css">
</head>

<body>

<header class="navbar-custom">
    <div class="logo-section">
        <img src="Assests/nietlogo.png" alt="NIET Logo" class="main-logo">
        <img src="Assests/get_future_ready.png" alt="Get Future Ready" class="tagline-logo">
    </div>

    <nav>
        <ul class="menu">
            <li><a href="Home.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="courses.html">Courses</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="logout.php" class="text-danger">Logout</a></li>
        </ul>
    </nav>
</header>

<section class="welcome-hero">
    <div class="welcome-container">
        <div class="fade-in-up">
            <span class="sub-heading">Welcome to the Institute</span>

            <h1>Welcome, <?php echo $userName; ?> 🎉</h1>

            <p>
                Experience world-class education and innovation at 
                Noida Institute of Engineering and Technology.
            </p>

            <div class="cta-group">
                <a href="Home.html" class="btn-primary-custom">Enter Portal</a>
                <a href="about.html" class="btn-secondary-custom">Learn More</a>
            </div>
        </div>
    </div>
</section>

<footer class="footer">
    <p>© 2026 NIET Greater Noida | All Rights Reserved</p>
</footer>

<script src="Welcome.js"></script>
</body>
</html>