document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to NIET Portal");

    const enterBtn = document.querySelector('.btn-primary-custom');

    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            console.log("Navigating to Home...");
            
            // Optional animation effect
            document.body.style.opacity = "0.7";
        });
    }
});