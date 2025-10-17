document.addEventListener("DOMContentLoaded", function () {
    // 🏥 MOCK DATA STORE - Simulate the JSON response from admin_reports.php
    const mockReportsData = {
        totalUsers: 150,
        activeDoctors: 25,
        blockedUsers: 12,
        totalAppointments: 450,
    };

    // Simulate the data loading process with a slight delay
    setTimeout(() => {
        const reportsData = mockReportsData; // Use the mock data

        // Debug: log the mock data
        console.log("Reports Data (Mocked):", reportsData);

        // Update DOM elements using the mock data
        document.getElementById("totalUsers").textContent = reportsData.totalUsers;
        document.getElementById("activeDoctors").textContent = reportsData.activeDoctors;
        document.getElementById("blockedUsers").textContent = reportsData.blockedUsers;
        document.getElementById("totalAppointments").textContent = reportsData.totalAppointments;

        // Render chart
        // NOTE: This assumes Chart.js library is loaded in your HTML
        const ctx = document.getElementById("reportsChart");
        if (ctx) {
            new Chart(ctx.getContext("2d"), {
                type: "bar",
                data: {
                    labels: ["Total Users", "Active Doctors", "Blocked Users", "Appointments"],
                    datasets: [{
                        label: "System Stats",
                        data: [
                            reportsData.totalUsers,
                            reportsData.activeDoctors,
                            reportsData.blockedUsers,
                            reportsData.totalAppointments
                        ],
                        backgroundColor: ["blue", "green", "red", "orange"]
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }

        // CSV Export
        const csvButton = document.getElementById("exportCSV");
        if (csvButton) {
            csvButton.addEventListener("click", () => {
                const csvData = [
                    ["Metric", "Value"],
                    ["Total Users", reportsData.totalUsers],
                    ["Active Doctors", reportsData.activeDoctors],
                    ["Blocked Users", reportsData.blockedUsers],
                    ["Total Appointments", reportsData.totalAppointments]
                ].map(e => e.join(",")).join("\n");

                const blob = new Blob([csvData], { type: "text/csv" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "reports.csv";
                a.click();
            });
        }

    }, 300); // 300ms delay to simulate network latency

    // PDF Export placeholder (Logic remains the same)
    const pdfButton = document.getElementById("exportPDF");
    if (pdfButton) {
        pdfButton.addEventListener("click", () => {
            alert("PDF Export functionality will be added later.");
        });
    }
});