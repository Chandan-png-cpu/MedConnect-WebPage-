document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Stop form from reloading the page

    console.log("Login form submitted! 🚀"); // Debug log

    const identifier = document.getElementById("identifier").value;
    const password = document.getElementById("password").value;
    const messageBox = document.getElementById("loginMessage");

    messageBox.innerText = ""; // Clear previous message
    console.log("Identifier:", identifier);
    // Note: Logging the password to the console is a security risk in a production app!
    console.log("Password:", password); 

    const formData = new URLSearchParams();
    formData.append("identifier", identifier);
    formData.append("password", password);

    // 🎯 IMPORTANT FIX: The URL is changed to a PHP backend script (e.g., login.php) 
    // that processes the login, rather than an HTML file.
    fetch("http://localhost:8080/php/login.php", {
        method: "POST",
        body: formData,
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
    })
    // 🎯 IMPORTANT FIX: Expect JSON response, not plain text, for reliable role checking.
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json(); // Parse the response body as JSON
    })
    .then(data => {
        console.log("Server Response (Parsed JSON):", data);

        // Assume the backend returns an object like { success: true, role: "admin" }
        if (data.success) {
            const userRole = data.role ? data.role.toLowerCase() : '';
            messageBox.style.color = "green";

            if (userRole === "admin") {
                alert("Welcome Admin!");
                window.location.href = "dashboard_admin.html";
            } else if (userRole === "patient") {
                alert("Welcome Patient!");
                window.location.href = "dashboard_patient.html";
            } else if (userRole === "doctor") {
                alert("Welcome Doctor!");
                window.location.href = "dashboard_doctor.html";
            } else {
                alert("Login successful, but user role is undefined.");
                messageBox.innerText = "Login successful, but role is unknown.";
            }
        } else {
            // Assume failure returns { success: false, message: "Invalid credentials" }
            const errorMessage = data.message || "Invalid username or password.";
            alert(errorMessage);
            messageBox.innerText = errorMessage;
            messageBox.style.color = "red";
        }
    })
    .catch(error => {
        console.error("Login request failed:", error);
        alert("Login request failed. Please try again.");
        messageBox.innerText = "Login request failed. Please check your server connection.";
        messageBox.style.color = "red";
    });
});