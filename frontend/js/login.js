document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const identifier = document.getElementById("identifier").value.trim();
    const password = document.getElementById("password").value.trim();
    const messageBox = document.getElementById("loginMessage");
    
    // Clear previous messages and set loading indicator
    messageBox.innerText = "Attempting login...";
    messageBox.style.color = "blue"; 

    /**
     * Simulation of the backend login process using hardcoded data.
     * @param {string} identifier - Username/Email.
     * @param {string} password - User password.
     * @returns {Promise<Object>} A promise that resolves with a simulated JSON response.
     */
    function simulateLogin(identifier, password) {
        // Hardcoded users for simulation
        const USERS = {
            // Identifier (Email/Username): { password: "p", role: "..." }
            "admin@clinic.com": { password: "admin", role: "admin" },
            "patient@test.com": { password: "patient", role: "patient" },
            "doctor@test.com": { password: "doctor", role: "doctor" },
        };
        
        // Simulate a network delay (1 second)
        return new Promise(resolve => {
            setTimeout(() => {
                const user = USERS[identifier.toLowerCase()];
                
                if (user && user.password === password) {
                    // Successful login
                    resolve({
                        success: true,
                        role: user.role
                    });
                } else {
                    // Failed login
                    resolve({
                        success: false,
                        message: "Invalid username or password (Simulated)."
                    });
                }
            }, 1000); 
        });
    }

    // --- Start of Simulated Login Flow ---

    simulateLogin(identifier, password)
    .then(data => {
        // Check the simulated data object
        if (data.success) {
            messageBox.style.color = "green";
            const userRole = data.role.toLowerCase();

            if (userRole === "admin") {
                messageBox.innerText = "Welcome Admin! Redirecting...";
                window.location.href = "dashboard_admin.html"; // Uncomment for live use
            } else if (userRole === "patient") {
                messageBox.innerText = "Welcome Patient! Redirecting...";
                window.location.href = "dashboard_patient.html"; // Uncomment for live use
            } else if (userRole === "doctor") {
                messageBox.innerText = "Welcome Doctor! Redirecting...";
                window.location.href = "dashboard_doctor.html"; // Uncomment for live use
            } else {
                messageBox.innerText = "Login successful, but role is unknown.";
                messageBox.style.color = "orange";
            }
        } else {
            // The simulated backend sends { success: false, message: "..." }
            messageBox.innerText = data.message || "Invalid username or password.";
            messageBox.style.color = "red";
        }
    })
    .catch(error => {
        // This catch block would only run if the Promise itself rejected (e.g., an internal JS error), 
        // not for a simulated "invalid credentials" which is handled in the .then() block.
        console.error('Simulated Login Error:', error);
        messageBox.innerText = "An unexpected error occurred during login simulation.";
        messageBox.style.color = "red";
    });
});