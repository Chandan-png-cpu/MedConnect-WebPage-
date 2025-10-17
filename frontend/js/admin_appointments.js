document.addEventListener("DOMContentLoaded", function () {
    const appointmentsTable = document.getElementById("appointmentsTable");
    const searchInput = document.getElementById("searchAppointment");
    const filterStatus = document.getElementById("filterStatus");

    // 🏥 MOCK DATA - Replace this with your actual API calls later
    let appointments = [
        { id: 1, patient: "Alice Johnson", doctor: "Dr. Smith", date: "2025-10-20", time: "10:00 AM", status: "Scheduled" },
        { id: 2, patient: "Bob Williams", doctor: "Dr. Jones", date: "2025-10-15", time: "02:30 PM", status: "Completed" },
        { id: 3, patient: "Charlie Brown", doctor: "Dr. Smith", date: "2025-10-25", time: "09:00 AM", status: "Rescheduled" },
        { id: 4, patient: "Dana Scully", doctor: "Dr. Jones", date: "2025-10-10", time: "04:00 PM", status: "Cancelled" },
        { id: 5, patient: "Ethan Hunt", doctor: "Dr. Lee", date: "2025-10-14", time: "11:00 AM", status: "Scheduled" } // Appointment in the past
    ];

    function fetchAppointments() {
        // Since we are not fetching from PHP, we just use the mock data and render.
        // In a real application, you would put your API fetch logic here.
        console.log("Fetching appointments (using mock data)...");
        renderAppointments();
    }

    function renderAppointments() {
        appointmentsTable.innerHTML = "";
        const today = new Date().toISOString().split("T")[0];
        let serial = 1;

        appointments.forEach(appointment => {
            // 1. Filter by Status
            if (filterStatus.value !== "all" && appointment.status !== filterStatus.value) return;

            // 2. Filter by Search Input
            const searchTerm = searchInput.value.toLowerCase();
            if (!appointment.patient.toLowerCase().includes(searchTerm) &&
                !appointment.doctor.toLowerCase().includes(searchTerm)) return;

            // 3. Determine if the appointment date has passed
            const datePassed = appointment.date < today && appointment.status !== "Completed" && appointment.status !== "Cancelled";

            // 4. Action Buttons Logic
            const actions = [];
            // The actions are available if the date has passed (and it wasn't completed/cancelled)
            // OR if the current status is Scheduled or Rescheduled.
            if (datePassed || appointment.status === "Scheduled" || appointment.status === "Rescheduled") {
                // Actions remain the same for frontend functionality
                actions.push(`<button class="btn btn-sm btn-warning" onclick="openRescheduleModal(${appointment.id})">Reschedule</button>`);
                actions.push(`<button class="btn btn-sm btn-danger" onclick="cancelAppointment(${appointment.id})">Cancel</button>`);
                actions.push(`<button class="btn btn-sm btn-success" onclick="markCompleted(${appointment.id})">Mark Completed</button>`);
            }

            // 5. Append Row to Table
            appointmentsTable.innerHTML += `
                <tr>
                    <td>${serial++}</td>
                    <td>${appointment.patient}</td>
                    <td>${appointment.doctor}</td>
                    <td>${appointment.date}</td>
                    <td>${appointment.time}</td>
                    <td><span class="badge bg-${getStatusColor(appointment.status)}">${appointment.status}</span></td>
                    <td>${actions.join(" ")}</td>
                </tr>
            `;
        });
    }

    function getStatusColor(status) {
        switch (status) {
            case "Scheduled": return "info";
            case "Rescheduled": return "warning";
            case "Cancelled": return "danger";
            case "Completed": return "success";
            default: return "secondary";
        }
    }

    // --- Window Functions (for Action Buttons) ---

    // Note: These functions now only update the mock data and re-render.
    // In a real app, you would replace the logic inside with your new API `fetch` calls.

    window.openRescheduleModal = function (appointmentId) {
        document.getElementById("rescheduleAppointmentId").value = appointmentId;
        // Assuming 'bootstrap' is loaded globally
        new bootstrap.Modal(document.getElementById("rescheduleModal")).show();
    }

    window.confirmReschedule = function () {
        const appointmentId = parseInt(document.getElementById("rescheduleAppointmentId").value);
        const newDate = document.getElementById("newRescheduleDate").value;

        if (!newDate) return alert("Please select a date");

        // 🛑 MOCK API INTERACTION
        const appointment = appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.date = newDate;
            appointment.status = "Rescheduled";
            alert(`Successfully rescheduled appointment ${appointmentId} to ${newDate}.`);
        } else {
            alert("Error: Appointment not found (in mock data).");
        }
        // 🛑 END MOCK

        renderAppointments(); // Re-render the list to show the change
        // Assuming 'bootstrap' is loaded globally
        bootstrap.Modal.getInstance(document.getElementById("rescheduleModal")).hide();
    }

    window.cancelAppointment = function (appointmentId) {
        if (!confirm(`Cancel appointment ID ${appointmentId}?`)) return;

        // 🛑 MOCK API INTERACTION
        const appointment = appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = "Cancelled";
            alert(`Successfully cancelled appointment ${appointmentId}.`);
        } else {
            alert("Error: Appointment not found (in mock data).");
        }
        // 🛑 END MOCK

        renderAppointments(); // Re-render the list to show the change
    }

    window.markCompleted = function (appointmentId) {
        // 🛑 MOCK API INTERACTION
        const appointment = appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = "Completed";
            alert(`Successfully marked appointment ${appointmentId} as Completed.`);
        } else {
            alert("Error: Appointment not found (in mock data).");
        }
        // 🛑 END MOCK

        renderAppointments(); // Re-render the list to show the change
    }

    // --- Event Listeners and Initialization ---

    searchInput.addEventListener("input", renderAppointments);
    filterStatus.addEventListener("change", renderAppointments);
    fetchAppointments(); // Initial load of appointments
});