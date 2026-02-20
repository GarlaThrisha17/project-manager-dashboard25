// Donut 1 - Tasks By Resource
new Chart(document.getElementById("resourceChart"), {
    type: "doughnut",
    data: {
        labels: ["John", "Robert", "Jose", "Nicholas", "Tony"],
        datasets: [{
            data: [17, 13, 8, 7, 5],
            backgroundColor: [
                "#42a5f5",
                "#66bb6a",
                "#ab47bc",
                "#ffa726",
                "#ef5350"
            ]
        }]
    },
    options: {
        responsive: true,
        cutout: "60%"
    }
});

// Donut 2 - Status
new Chart(document.getElementById("statusChart"), {
    type: "doughnut",
    data: {
        labels: ["On Time", "Before Time", "Delayed"],
        datasets: [{
            data: [8, 6, 10],
            backgroundColor: [
                "#00c853",
                "#ffd600",
                "#ff3d00"
            ]
        }]
    },
    options: {
        responsive: true,
        cutout: "60%"
    }
});

// Bar Chart
new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["Proj A", "Proj B", "Proj C", "Proj D", "Proj E"],
        datasets: [
            {
                label: "Actual Hours",
                data: [2400, 2100, 1800, 1500, 1700],
                backgroundColor: "#5d77b8"
            },
            {
                label: "Estimated Hours",
                data: [2600, 2300, 2000, 1700, 1900],
                backgroundColor: "#26c6da"
            }
        ]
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
