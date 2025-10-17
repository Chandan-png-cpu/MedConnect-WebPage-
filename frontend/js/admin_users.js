document.addEventListener("DOMContentLoaded", function () {
    const userTableBody = document.getElementById("userTableBody");
    const searchInput = document.getElementById("searchUser");
    const filterStatus = document.getElementById("filterStatus");
    const filterRole = document.getElementById("filterRole");
    const selectAllCheckbox = document.getElementById("selectAll");
    const deleteSelectedButton = document.getElementById("deleteSelected");

    // 🏥 MOCK DATA STORE
    let mockUsers = [
        { id: 101, name: "Alice Smith", email: "alice@example.com", role: "patient", status: "active" },
        { id: 201, name: "Dr. Bob Johnson", email: "bob@clinic.com", role: "doctor", status: "blocked" },
        { id: 102, name: "Charlie Brown", email: "charlie@example.com", role: "patient", status: "active" },
        { id: 202, name: "Dr. Dana Lee", email: "dana@clinic.com", role: "doctor", status: "pending" },
        { id: 103, name: "Ethan Hunt", email: "ethan@example.com", role: "patient", status: "blocked" },
    ];

    // Function to simulate fetching and filtering data from the mock store
    function fetchUsers() {
        const searchQuery = searchInput.value.trim().toLowerCase();
        const statusFilter = filterStatus.value;
        const roleFilter = filterRole.value;

        // 1. Filter by Role (using mockUsers directly)
        let filteredUsers = mockUsers.filter(user => {
            return roleFilter === "all" || user.role === roleFilter;
        });
        
        // Render the filtered data
        renderUsers(filteredUsers, searchQuery, statusFilter);
        
        // Reset select all checkbox state
        selectAllCheckbox.checked = false;
    }

    // Render users dynamically
    function renderUsers(users, searchQuery, statusFilter) {
        userTableBody.innerHTML = "";

        users.forEach(user => {
            // 2. Filter by Status
            if (statusFilter !== "all" && user.status !== statusFilter) return;
            
            // 3. Filter by Search Query (Name or Email)
            if (!user.name.toLowerCase().includes(searchQuery) && !user.email.toLowerCase().includes(searchQuery)) return;

            userTableBody.innerHTML += `
                <tr>
                    <td><input type="checkbox" class="userCheckbox" data-id="${user.id}" data-role="${user.role}"></td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>
                        <span class="badge bg-${user.status === "active" ? "success" : user.status === "blocked" ? "danger" : "warning"}">
                            ${user.status}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-${user.status === "blocked" ? "success" : "danger"} toggle-status" data-id="${user.id}" data-role="${user.role}">
                            ${user.status === "blocked" ? "Unblock" : "Block"}
                        </button>
                        <button class="btn btn-sm btn-danger delete-user" data-id="${user.id}" data-role="${user.role}">Delete</button>
                    </td>
                </tr>
            `;
        });
    }

    // Handle block/unblock and delete actions
    userTableBody.addEventListener("click", function (event) {
        if (event.target.classList.contains("toggle-status")) {
            const userId = event.target.getAttribute("data-id");
            const role = event.target.getAttribute("data-role");
            const action = event.target.textContent.trim() === "Block" ? "block" : "unblock";
            updateUserStatus(parseInt(userId), role, action);
        }

        if (event.target.classList.contains("delete-user")) {
            const userId = event.target.getAttribute("data-id");
            const role = event.target.getAttribute("data-role");
            deleteUser(parseInt(userId), role);
        }
    });

    // Function to update user status (block/unblock) - MOCK IMPLEMENTATION
    function updateUserStatus(userId, role, action) {
        // Find the user in the mock data and update the status
        const userIndex = mockUsers.findIndex(u => u.id === userId && u.role === role);

        if (userIndex !== -1) {
            mockUsers[userIndex].status = (action === "block" ? "blocked" : "active");
            console.log(`Mock Action: User ${userId} (${role}) status set to ${mockUsers[userIndex].status}`);
            fetchUsers(); // Re-render the list
        } else {
            console.error(`Mock Error: User ${userId} not found.`);
        }
    }

    // Function to delete a user - MOCK IMPLEMENTATION
    function deleteUser(userId, role) {
        if (!confirm(`Are you sure you want to delete user ID ${userId} (${role})?`)) return;

        // Filter out the user from the mock data
        const initialLength = mockUsers.length;
        mockUsers = mockUsers.filter(u => !(u.id === userId && u.role === role));

        if (mockUsers.length < initialLength) {
            console.log(`Mock Action: User ${userId} (${role}) deleted.`);
            fetchUsers(); // Re-render the list
        } else {
            console.error(`Mock Error: User ${userId} not found for deletion.`);
        }
    }

    // Select/Deselect all users
    selectAllCheckbox.addEventListener("change", function () {
        document.querySelectorAll(".userCheckbox").forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
    });

    // Bulk delete selected users
    deleteSelectedButton.addEventListener("click", function () {
        const selectedUsers = document.querySelectorAll(".userCheckbox:checked");

        if (selectedUsers.length === 0) {
            alert("No users selected.");
            return;
        }

        if (!confirm(`Are you sure you want to delete ${selectedUsers.length} selected users?`)) return;

        // Collect all IDs and roles to delete in one go
        const usersToDelete = Array.from(selectedUsers).map(checkbox => ({
            id: parseInt(checkbox.getAttribute("data-id")),
            role: checkbox.getAttribute("data-role")
        }));
        
        // MOCK BULK DELETE: Update mockUsers array
        mockUsers = mockUsers.filter(u => {
            // Check if the current user is NOT in the list of users to delete
            return !usersToDelete.some(d => d.id === u.id && d.role === u.role);
        });

        console.log(`Mock Action: Deleted ${usersToDelete.length} users.`);
        fetchUsers(); // Re-render the list
        selectAllCheckbox.checked = false; // Reset the select all checkbox
    });

    // Search and filter event listeners
    searchInput.addEventListener("input", fetchUsers);
    filterStatus.addEventListener("change", fetchUsers);
    filterRole.addEventListener("change", fetchUsers);

    // Initial load of users
    fetchUsers();
});