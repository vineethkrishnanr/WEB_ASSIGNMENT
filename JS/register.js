
function validateForm() {
    // STEP 1: GET VALUES FROM HTML
    var fullname = document.getElementById("fullname").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var password = document.getElementById("Password").value;
    var confirm = document.getElementById("ConfirmPassword").value;

    // STEP 2: CLEAR PREVIOUS ERRORS
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("PasswordError").textContent = "";
    document.getElementById("ConfirmError").textContent = "";
    document.getElementById("success").textContent = "";

    // STEP 3: START ASSUMING THE VALUE IS RIGHT
    var isValid = true;

    // FULL NAME VALIDATION
    if (fullname === "") {
        document.getElementById("nameError").textContent = "Enter full name";
        isValid = false;
    } else if (fullname.length < 3) {
        document.getElementById("nameError").textContent = "Name must have at least 3 characters";
        isValid = false;
    }

    // EMAIL VALIDATION
    if (email === "") {
        document.getElementById("emailError").textContent = "Enter your email";
        isValid = false;
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        isValid = false;
    }

    // PHONE VALIDATION
    if (phone === "") {
        document.getElementById("phoneError").textContent = "Enter phone number";
        isValid = false;
    } else if (phone.length !== 10 || isNaN(phone)) {
        document.getElementById("phoneError").textContent = "Enter a valid 10 digit phone number";
        isValid = false;
    }

    // PASSWORD VALIDATION
    if (password === "") {
        document.getElementById("PasswordError").textContent = "Enter password";
        isValid = false;
    } else if (password.length < 8) {
        document.getElementById("PasswordError").textContent = "Password must contain at least 8 characters";
        isValid = false;
    }

    // CONFIRM PASSWORD VALIDATION
    if (confirm === "") {
        document.getElementById("ConfirmError").textContent = "Confirm your password";
        isValid = false;
    } else if (password !== confirm) {
        document.getElementById("ConfirmError").textContent = "Passwords do not match";
        isValid = false;
    }

    // SUCCESS MESSAGE
    if (isValid) {
        document.getElementById("success").textContent = "Registration successful!";
    }

    return false;
}
