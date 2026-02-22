document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("form"); // Assumes you have one form on the login page

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Stop the page from reloading immediately

        // Create FormData from the form inputs
        const formData = new FormData(this);

        // Send the data to your backend login file
        fetch("login.php", { // Ensure this matches your actual filename (e.g., login.php)
            method: "POST",
            body: formData
        })
        .then(response => response.json()) // We expect the server to send JSON back
        .then(data => {
            if (data.status === "success") {
                // THIS IS THE KEY: Redirect to your new Welcome page
                window.location.href = "Welcome.html";
            } else {
                alert("Login Failed: " + data.message);
            }
        })
        .catch(error => {
            console.error("Error:", error);
            // If you haven't set up the backend yet, 
            // you can force a redirect for testing by uncommenting the line below:
            // window.location.href = "Welcome.html";
        });
    });
});