document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const nameInput = document.querySelector("input[name='name']");
    const fatherInput = document.querySelector("input[name='Fname']");
    const emailInput = document.querySelector("input[name='email']");
    const passwordInput = document.querySelector("input[name='password']");
    const contactInput = document.querySelector("input[name='contact']");

    // ---------- Helper Functions ---------- //

    function showError(input, message) {
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");

        let feedback = input.nextElementSibling;
        if (!feedback || !feedback.classList.contains("invalid-feedback")) {
            feedback = document.createElement("div");
            feedback.className = "invalid-feedback";
            input.parentNode.appendChild(feedback);
        }
        feedback.textContent = message;
    }

    function showSuccess(input) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
    }

    function validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function validatePassword(password) {
        // Minimum 8 chars, 1 uppercase, 1 lowercase, 1 number
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        return regex.test(password);
    }

    function validateName(name) {
        const regex = /^[A-Za-z\s]{3,}$/;
        return regex.test(name);
    }

    function validateContact(contact) {
        const regex = /^[0-9]{10}$/;
        return regex.test(contact);
    }

    // ---------- Real-Time Validation ---------- //

    nameInput.addEventListener("input", function () {
        if (!validateName(this.value.trim())) {
            showError(this, "Enter at least 3 alphabetic characters.");
        } else {
            showSuccess(this);
        }
    });

    fatherInput.addEventListener("input", function () {
        if (!validateName(this.value.trim())) {
            showError(this, "Enter a valid father's name.");
        } else {
            showSuccess(this);
        }
    });

    emailInput.addEventListener("input", function () {
        if (!validateEmail(this.value.trim())) {
            showError(this, "Enter a valid email address.");
        } else {
            showSuccess(this);
        }
    });

    passwordInput.addEventListener("input", function () {
        if (!validatePassword(this.value.trim())) {
            showError(this, "Password must be 8+ chars, include uppercase, lowercase & number.");
        } else {
            showSuccess(this);
        }
    });

    contactInput.addEventListener("input", function () {
        if (!validateContact(this.value.trim())) {
            showError(this, "Enter a valid 10-digit mobile number.");
        } else {
            showSuccess(this);
        }
    });

    // ---------- Form Submission ---------- //

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (
            validateName(nameInput.value.trim()) &&
            validateName(fatherInput.value.trim()) &&
            validateEmail(emailInput.value.trim()) &&
            validatePassword(passwordInput.value.trim()) &&
            validateContact(contactInput.value.trim())
        ) {
            // Save to localStorage (for demo purpose)
            const userData = {
                name: nameInput.value.trim(),
                fatherName: fatherInput.value.trim(),
                email: emailInput.value.trim(),
                contact: contactInput.value.trim()
            };

            localStorage.setItem("userRegistration", JSON.stringify(userData));

            alert("Registration Successful!");
            form.submit(); // Continue to PHP backend
        } else {
            alert("Please fix errors before submitting.");
        }
    });

    // ---------- Password Toggle ---------- //

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = "Show";
    toggleBtn.className = "btn btn-sm btn-outline-secondary mt-2";

    passwordInput.parentNode.appendChild(toggleBtn);

    toggleBtn.addEventListener("click", function () {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleBtn.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            toggleBtn.textContent = "Show";
        }
    });

});