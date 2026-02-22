document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector(".navbar-custom");
    const heroContent = document.querySelector(".hero-content");
    const exploreBtn = document.querySelector(".btn-main");

    // Sticky Header
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.style.position = "fixed";
            header.style.top = "0";
            header.style.width = "100%";
            header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
            header.style.backgroundColor = "#ffffff";
            header.style.zIndex = "1000";
        } else {
            header.style.position = "relative";
            header.style.boxShadow = "none";
        }
    });

    // Hero Animation
    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(30px)";
    heroContent.style.transition = "all 1s ease";

    setTimeout(() => {
        heroContent.style.opacity = "1";
        heroContent.style.transform = "translateY(0)";
    }, 300);

    // Button Hover
    exploreBtn.addEventListener("mouseenter", function () {
        this.style.transform = "scale(1.05)";
        this.style.transition = "0.3s ease";
    });

    exploreBtn.addEventListener("mouseleave", function () {
        this.style.transform = "scale(1)";
    });

});