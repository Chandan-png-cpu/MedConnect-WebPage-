document.addEventListener("DOMContentLoaded", function () {
    const doctorRequestsTable = document.getElementById("doctorRequestsTable");
    
    // 🏥 MOCK DATA STORE - Represents doctors awaiting approval
    let mockDoctorRequests = [
        { id: 301, full_name: "Dr. Eleanor Vance", email: "elva@med.com", phone_number: "555-1234", specialty: "Cardiology", experience: 10 },
        { id: 302, full_name: "Dr. Michael Chen", email: "mchen@hospital.org", phone_number: "555-5678", specialty: "Pediatrics", experience: 5 },
        { id: 303, full_name: "Dr. Sarah Adams", email: "sarah_adams@clinic.net", phone_number: "555-9012", specialty: "Dermatology", experience: 8 }
    ];

    // Main function to fetch (mock) and render doctors
    function fetchAndRenderDoctors() {
        // --- MOCK FETCH START ---
        const data = mockDoctorRequests;
        // --- MOCK FETCH END ---

        doctorRequestsTable.innerHTML = ""; // Clear table before adding new data

        data.forEach(doctor => {
            doctorRequestsTable.innerHTML += `
                <tr>
                    <td>${doctor.full_name}</td>
                    <td>${doctor.email}</td>
                    <td>${doctor.phone_number}</td>
                    <td>${doctor.specialty}</td>
                    <td>${doctor.experience} years</td>
                    <td>
                        <button class="btn btn-sm btn-success approve-doctor" data-id="${doctor.id}">Approve</button>
                        <button class="btn btn-sm btn-danger reject-doctor" data-id="${doctor.id}">Reject</button>
                    </td>
                </tr>
            `;
        });

        // Reattach event listeners to the new buttons
        attachEventListeners();
    }
    
    // Function to handle button click delegation
    function attachEventListeners() {
        // Clear previous listeners to avoid duplicates after re-rendering
        doctorRequestsTable.removeEventListener('click', handleActionClick);
        doctorRequestsTable.addEventListener('click', handleActionClick);
    }
    
    // Unified click handler for the table body
    function handleActionClick(event) {
        const target = event.target;
        if (target.classList.contains("approve-doctor")) {
            updateDoctorStatus(parseInt(target.getAttribute("data-id")), "approved");
        } else if (target.classList.contains("reject-doctor")) {
            updateDoctorStatus(parseInt(target.getAttribute("data-id")), "rejected");
        }
    }

    // Function to update user status - MOCK IMPLEMENTATION
    window.updateDoctorStatus = function (doctorId, status) {
        // Find the index of the doctor in the mock array
        const index = mockDoctorRequests.findIndex(d => d.id === doctorId);

        if (index > -1) {
            // Remove the doctor from the mock list (as they are now approved/rejected)
            mockDoctorRequests.splice(index, 1);
            
            // Inform the user about the mock action
            alert(`Doctor ID ${doctorId} successfully ${status}. (Mocked action)`);
            console.log(`Mock Action: Doctor ID ${doctorId} was ${status}. Remaining requests:`, mockDoctorRequests);
            
            // Re-render the table with the updated list
            fetchAndRenderDoctors();
        } else {
            alert(`Error: Doctor ID ${doctorId} not found.`);
        }
    }

    // Initial load
    fetchAndRenderDoctors();
});

// The updateDoctorStatus function is now defined inside the DOMContentLoaded scope 
// and exposed globally via 'window.' for compatibility, but its implementation is
// purely mock logic, replacing the fetch calls.