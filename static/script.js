
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. DARK MODE
    // =====================================

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeText = document.getElementById("themeText");

    function applyTheme(theme) {
        document.body.classList.toggle("dark", theme === "dark");

        if (themeIcon) {
            themeIcon.textContent = theme === "dark" ? "☀" : "☾";
        }

        if (themeText) {
            themeText.textContent = theme === "dark"
                ? "Light Mode"
                : "Dark Mode";
        }
    }

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("skillpath-theme") || "light";
    } catch (error) {
        console.warn("Could not read saved theme:", error);
    }

    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            const newTheme = document.body.classList.contains("dark")
                ? "light"
                : "dark";

            try {
                localStorage.setItem("skillpath-theme", newTheme);
            } catch (error) {
                console.warn("Could not save theme:", error);
            }

            applyTheme(newTheme);
        });
    }


    // =====================================
    // 2. DOWNLOAD REPORT
    // =====================================

    const downloadButton = document.getElementById("downloadReport");

    if (downloadButton) {
        downloadButton.addEventListener("click", function () {
            window.print();
        });
    }


    // =====================================
    // 3. SIDEBAR NAVIGATION
    // =====================================

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });


    // =====================================
    // 4. READ DASHBOARD DATA
    // =====================================

    const dashboardElement = document.getElementById("dashboard-data");

    // Charts are only available after a learner profile is created.
    if (!dashboardElement) {
        return;
    }

    let dashboard;

    try {
        dashboard = JSON.parse(dashboardElement.textContent);
    } catch (error) {
        console.error("Could not read dashboard data:", error);
        return;
    }

    const totalCourses = Number(dashboard.totalCourses) || 0;
    const completedCourses = Number(dashboard.completedCourses) || 0;

    const requiredSkills = Number(dashboard.requiredSkills) || 0;
    const existingSkills = Number(dashboard.existingSkills) || 0;
    const missingSkills = Number(dashboard.missingSkills) || 0;


    // =====================================
    // 5. GET COURSE CHECKBOXES
    // =====================================

    const courseCheckboxes = Array.from(
        document.querySelectorAll(
            'input[name="completed_courses"]'
        )
    );


    // =====================================
    // 6. INITIAL SKILL COUNTS
    // =====================================

    function getSkillCounts() {

        const completedCount = courseCheckboxes.filter(
            checkbox => checkbox.checked
        ).length;

        // Each completed recommended course represents
        // one additional skill developed.

        const newlyAcquired = Math.min(
            completedCount,
            missingSkills
        );

        const acquired = Math.min(
            requiredSkills,
            existingSkills + newlyAcquired
        );

        const missing = Math.max(
            0,
            requiredSkills - acquired
        );

        return {
            completedCount,
            acquired,
            missing
        };
    }


    // =====================================
    // 7. INITIALIZE COURSE COMPLETION CHART
    // =====================================

    let completionChart = null;

    const completionCanvas = document.getElementById(
        "completionChart"
    );

    if (completionCanvas && typeof Chart !== "undefined") {

        completionChart = new Chart(completionCanvas, {

            type: "doughnut",

            data: {
                labels: ["Completed", "Remaining"],

                datasets: [{
                    data: [0, 1],

                    backgroundColor: [
                        "#269c75",
                        "#e9e9f2"
                    ],

                    borderWidth: 0,

                    hoverOffset: 6
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                cutout: "72%",

                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }

        });

    }


    // =====================================
    // 8. INITIALIZE SKILL OVERVIEW CHART
    // =====================================

    let skillChart = null;

    const skillCanvas = document.getElementById("skillChart");

    if (skillCanvas && typeof Chart !== "undefined") {

        skillChart = new Chart(skillCanvas, {

            type: "bar",

            data: {
                labels: [
                    "Acquired Skills",
                    "Missing Skills"
                ],

                datasets: [{
                    label: "Number of Skills",

                    data: [
                        existingSkills,
                        missingSkills
                    ],

                    backgroundColor: [
                        "#269c75",
                        "#d58a39"
                    ],

                    borderRadius: 7,

                    barThickness: 45
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,

                        ticks: {
                            precision: 0
                        }
                    }
                }
            }

        });

    } else if (typeof Chart === "undefined") {

        console.error(
            "Chart.js is not loaded. Check the Chart.js script in index.html."
        );

    }


    // =====================================
    // 9. UPDATE BOTH CHARTS AND READINESS
    // =====================================

    function updateDashboard() {

        const counts = getSkillCounts();

        const completed = counts.completedCount;

        const remaining = Math.max(
            0,
            totalCourses - completed
        );


        // Update Course Completion Chart

        if (completionChart) {

            completionChart.data.datasets[0].data = totalCourses === 0
                ? [0, 1]
                : [completed, remaining];

            completionChart.update();
        }


        // Update Skill Overview Chart

        if (skillChart) {

            skillChart.data.datasets[0].data = [
                counts.acquired,
                counts.missing
            ];

            skillChart.update();
        }


        // Update Skill Readiness

        const readiness = requiredSkills === 0
            ? 100
            : Math.round(
                (counts.acquired / requiredSkills) * 100
            );

        const readinessValue = document.getElementById(
            "readinessValue"
        );

        const readinessBar = document.getElementById(
            "readinessBar"
        );

        if (readinessValue) {
            readinessValue.textContent = readiness + "%";
        }

        if (readinessBar) {
            readinessBar.style.width = readiness + "%";
        }

    }


    // =====================================
    // 10. LISTEN FOR COURSE CHECKBOX CHANGES
    // =====================================

    courseCheckboxes.forEach(function (checkbox) {

        checkbox.addEventListener("change", function () {

            updateDashboard();

        });

    });


    // =====================================
    // 11. DISPLAY INITIAL DASHBOARD DATA
    // =====================================

    updateDashboard();


    console.log("SkillPath dashboard initialized successfully.");

});
