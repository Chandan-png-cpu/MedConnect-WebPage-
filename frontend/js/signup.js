document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const identifier = document.getElementById("identifier").value;
    const password = document.getElementById("password").value;
    const messageBox = document.getElementById("loginMessage");

    // Clear previous messages
    messageBox.innerText = "";
    messageBox.style.color = "black"; // Reset color

    // --- MOCK LOGIN LOGIC START ---

    // 1. Define dummy credentials and roles for testing
    let loginSuccess = false;
    let userRole = null;
    let errorMessage = "Invalid username or password.";

    // Simple, client-side credential check (FOR DEMO/MOCK ONLY!)
    if (identifier === "admin" && password === "admin123") {
        loginSuccess = true;
        userRole = "admin";
    } else if (identifier === "patient" && password === "patient123") {
        loginSuccess = true;
        userRole = "patient";
    } else if (identifier === "doctor" && password === "doctor123") {
        loginSuccess = true;
        userRole = "doctor";
    } else {
        // If credentials don't match any mock user
        loginSuccess = false;
    }

    // Simulate network delay using setTimeout for a realistic feel
    setTimeout(() => {
        // --- MOCK RESPONSE PROCESSING (Equivalent to the .then(data => ...) block) ---

        if (loginSuccess) {
            messageBox.style.color = "green";
            const role = userRole.toLowerCase();

            if (role === "admin") {
                messageBox.innerText = "Welcome Admin! Redirecting...";
                // window.location.href = "dashboard_admin.html"; // Uncomment to enable redirect
            } else if (role === "patient") {
                messageBox.innerText = "Welcome Patient! Redirecting...";
                // window.location.href = "dashboard_patient.html"; // Uncomment to enable redirect
            } else if (role === "doctor") {
                messageBox.innerText = "Welcome Doctor! Redirecting...";
                // window.location.href = "dashboard_doctor.html"; // Uncomment to enable redirect
            } else {
                messageBox.innerText = "Login successful, but role is unknown.";
                messageBox.style.color = "orange";
            }
        } else {
            messageBox.innerText = errorMessage;
            messageBox.style.color = "red";
        }
        
    }, 500); // 500ms delay to simulate server response time

    // --- MOCK LOGIN LOGIC END ---
});