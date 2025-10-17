document.addEventListener("DOMContentLoaded", function () {
    // === SESSION CHECK (Mocked) ===
    // This section simulates a successful session check and handles the logic
    // without making a network request to session_handler.php.

    const mockSessionStatus = "success"; // Change to "error" to test redirect to login.html

    if (mockSessionStatus === "success") {
        console.log("Session Active: (Mocked)");
    } else {
        console.log("Session Error: (Mocked) User not logged in.");
        // window.location.href = "login.html"; // Uncomment to enable redirect on mock error
    }

    // === NOTIFICATIONS (Admin Only) - Mocked Data ===
    // This section replaces the fetch call to admin_notifications.php with static data.
    const notificationsList = document.getElementById("notifications-list");
    const currentDateTime = document.getElementById("currentDateTime");

    if (notificationsList && currentDateTime) {
        // Mock data structure matching the expected JSON from PHP
        const mockNotificationData = {
            pendingApprovals: 3,
            blockedDoctors: 1,
            blockedPatients: 2,
            currentDateTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        };

        // Simulate fetching and processing data
        // You can wrap this in a setTimeout if you want to simulate network delay
        setTimeout(() => {
            notificationsList.innerHTML = `
                <li>${mockNotificationData.pendingApprovals} doctor approval(s) pending.</li>
                <li>${mockNotificationData.blockedDoctors} doctor(s) are currently blocked.</li>
                <li>${mockNotificationData.blockedPatients} patient(s) are currently blocked.</li>
            `;
            currentDateTime.textContent = "Last checked at: " + mockNotificationData.currentDateTime;
            console.log("Notifications loaded with mock data.");
        }, 300); // 300ms delay for simulation
    }

    // === PROFILE MENU TOGGLE ===
    const profileIcon = document.getElementById("profile-icon");
    const profileMenu = document.getElementById("profile-menu");

    if (profileIcon && profileMenu) {
        // Ensure menu is initially hidden (Bootstrap or custom class)
        profileMenu.classList.remove("show");

        profileIcon.addEventListener("click", function (event) {
            event.stopPropagation();
            profileMenu.classList.toggle("show");
        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {
            if (!profileIcon.contains(event.target) && !profileMenu.contains(event.target)) {
                profileMenu.classList.remove("show");
            }
        });
    }

    // === DARK MODE TOGGLE ===
    const darkModeToggle = document.getElementById("toggle-dark-mode");

    if (darkModeToggle) {
        darkModeToggle.addEventListener("click", function (event) {
            event.preventDefault();
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("darkMode", "enabled");
            } else {
                localStorage.removeItem("darkMode");
            }
        });

        // Apply on load if stored
        if (localStorage.getItem("darkMode") === "enabled") {
            document.body.classList.add("dark-mode");
        }
    }

    // === CARD REDIRECTION ===
    const dashboardCards = document.querySelectorAll(".card");
    dashboardCards.forEach(card => {
        card.addEventListener("click", function () {
            const page = this.getAttribute("data-page");
            if (page) {
                window.location.href = page;
            }
        });
    });
});