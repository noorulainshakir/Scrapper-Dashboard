// ===================== TEMPORARY SCRAPER DATA =====================
const scrapers = [
    { id: "001", name: "Luxottica", status: "stopped", lastRun: "Not Available", nextRun: "Not Scheduled" },
    { id: "002", name: "Safilo", status: "stopped", lastRun: "Not Available", nextRun: "Not Scheduled" }
];

// ===================== DETECT CURRENT PAGE =====================
const currentPage = window.location.pathname.split("/").pop(); // index.html, services.html, schedules.html, logs.html

// ===================== RENDER SCRAPERS =====================
function renderScrapers() {
    const container = document.getElementById("scraperList");
    if (!container) return;
    container.innerHTML = "";

    scrapers.forEach(scraper => {
        let actionsHTML = `
            <button class="start-btn ${scraper.status === 'running' ? 'disabled' : ''}">Start</button>
            <button class="stop-btn ${scraper.status !== 'running' ? 'disabled' : ''}">Stop</button>
        `;

        if(currentPage === "services.html") {
            actionsHTML += `<button class="schedule-btn">Schedule</button>
                            <button class="view-log-btn">View Logs</button>`;
        }

        if(currentPage === "schedules.html") {
            actionsHTML += `<button class="edit-schedule-btn">Edit</button>
                            <button class="remove-schedule-btn">Remove</button>`;
        }

        container.innerHTML += `
            <div class="scraper-card" data-id="${scraper.id}">
                <h3>${scraper.name}</h3>
                <p>ID: ${scraper.id}</p>
                <p>Status: <span class="status ${scraper.status}">${scraper.status.toUpperCase()}</span></p>
                <p>Last Run: ${scraper.lastRun}</p>
                <p class="next-run">Next Run: ${scraper.nextRun}</p>
                <div class="actions">
                    ${actionsHTML}
                </div>
            </div>
        `;
    });

    attachScraperEvents();
}

// ===================== BUTTON EVENTS =====================
function attachScraperEvents() {
    // Start buttons
    document.querySelectorAll(".start-btn").forEach(btn => {
        btn.onclick = (e) => {
            const card = e.target.closest(".scraper-card") || e.target.closest("tr");
            startScraper(card.dataset.id);
        };
    });

    // Stop buttons
    document.querySelectorAll(".stop-btn").forEach(btn => {
        btn.onclick = (e) => {
            const card = e.target.closest(".scraper-card") || e.target.closest("tr");
            stopScraper(card.dataset.id);
        };
    });

    // Schedule buttons (services.html)
    if(currentPage === "services.html") {
        document.querySelectorAll(".schedule-btn").forEach(btn => {
            btn.onclick = (e) => {
                const card = e.target.closest(".scraper-card") || e.target.closest("tr");
                document.getElementById("schedScraperId").value = card.dataset.id;
                document.getElementById("schedScraperName").value = card.querySelector("h3, td:nth-child(2)").textContent;
                document.getElementById("scheduleModal").classList.add("modal-open");
            };
        });
    }

    // Edit buttons (schedules.html)
    if(currentPage === "schedules.html") {
        document.querySelectorAll(".edit-schedule-btn").forEach(btn => {
            btn.onclick = (e) => {
                const card = e.target.closest(".scraper-card") || e.target.closest("tr");
                document.getElementById("schedScraperId").value = card.dataset.id;
                document.getElementById("schedScraperName").value = card.querySelector("h3, td:nth-child(2)").textContent;
                document.getElementById("scheduleModal").classList.add("modal-open");
            };
        });

        // Remove buttons
        document.querySelectorAll(".remove-schedule-btn").forEach(btn => {
            btn.onclick = (e) => {
                const card = e.target.closest(".scraper-card") || e.target.closest("tr");
                card.remove();
                showToast("Schedule removed");
            };
        });
    }
}
// ===================== START / STOP FUNCTIONS =====================
function startScraper(id) {
    const element = document.querySelector(`.scraper-card[data-id="${id}"]`) || document.querySelector(`tr[data-id="${id}"]`);
    if (!element) return;

    element.dataset.status = "running";
    const statusEl = element.querySelector(".status");
    statusEl.textContent = "Running";
    statusEl.className = "status running";

    const startBtn = element.querySelector(".start-btn");
    const stopBtn = element.querySelector(".stop-btn");
    if (startBtn) startBtn.disabled = true;
    if (stopBtn) stopBtn.disabled = false;

    showToast(`Scraper ${id} started`);
}

function stopScraper(id) {
    const element = document.querySelector(`.scraper-card[data-id="${id}"]`) || document.querySelector(`tr[data-id="${id}"]`);
    if (!element) return;

    element.dataset.status = "stopped";
    const statusEl = element.querySelector(".status");
    statusEl.textContent = "Stopped";
    statusEl.className = "status stopped";

    const startBtn = element.querySelector(".start-btn");
    const stopBtn = element.querySelector(".stop-btn");
    if (startBtn) startBtn.disabled = false;
    if (stopBtn) stopBtn.disabled = true;

    showToast(`Scraper ${id} stopped`);
}


// ===================== SCHEDULE MODAL =====================
if(currentPage === "services.html" || currentPage === "schedules.html") {
    document.getElementById("cancelScheduleBtn")?.addEventListener("click", () => {
        document.getElementById("scheduleModal").classList.remove("modal-open");
    });

    document.getElementById("saveScheduleBtn")?.addEventListener("click", () => {
        const id = document.getElementById("schedScraperId").value;
        const freq = document.getElementById("schedFreq").value;
        const cron = document.getElementById("schedCron").value;

        const card = document.querySelector(`.scraper-card[data-id="${id}"]`) || document.querySelector(`tr[data-id="${id}"]`);
        if(!card) return;

        const nextRunP = card.querySelector(".next-run");
        if(nextRunP) {
            nextRunP.textContent = freq === "custom" ? `Cron: ${cron}` : freq.charAt(0).toUpperCase() + freq.slice(1);
        }

        document.getElementById("scheduleModal").classList.remove("modal-open");
        showToast("Schedule saved");
    });
}

// ===================== TOAST =====================
function showToast(message) {
    const toast = document.getElementById("toast");
    if(!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
}

// ===================== LOGS PAGE =====================
const logs = [
    { id: "001", name: "Luxottica", status: "completed", timestamp: "Today 4:20 PM", error: "-" },
    { id: "002", name: "Safilo", status: "failed", timestamp: "Today 3:50 PM", error: "Timeout Error" }
];

function renderLogs() {
    const tbody = document.getElementById("logsTableBody");
    if(!tbody) return;

    tbody.innerHTML = "";
    logs.forEach(log => {
        tbody.innerHTML += `
            <tr data-id="${log.id}">
                <td>${log.id}</td>
                <td>${log.name}</td>
                <td><span class="status ${log.status}">${log.status.toUpperCase()}</span></td>
                <td>${log.timestamp}</td>
                <td>${log.error}</td>
                <td><button class="view-log-btn">View</button></td>
            </tr>
        `;
    });

    document.querySelectorAll(".view-log-btn").forEach(btn => {
        btn.onclick = (e) => {
            const row = e.target.closest("tr");
            const logId = row.dataset.id;
            const logData = logs.find(l => l.id === logId);

            const modalBody = document.getElementById("modalBody");
            if(modalBody) {
                modalBody.innerHTML = `
                    <p><strong>Scraper ID:</strong> ${logData.id}</p>
                    <p><strong>Name:</strong> ${logData.name}</p>
                    <p><strong>Status:</strong> ${logData.status.toUpperCase()}</p>
                    <p><strong>Timestamp:</strong> ${logData.timestamp}</p>
                    <p><strong>Error:</strong> ${logData.error}</p>
                `;
                document.getElementById("logModal").classList.add("modal-open");
            }
        };
    });
}

document.getElementById("closeLogModal")?.addEventListener("click", () => {
    document.getElementById("logModal").classList.remove("modal-open");
});

// ===================== SERVICE LOGS (NEW FEATURE) =====================
const serviceLogs = {
    "001": [
        { timestamp: "Today 4:00 PM", status: "completed", message: "Sync finished successfully" },
        { timestamp: "Today 3:30 PM", status: "failed", message: "Timeout error" }
    ],
    "002": [
        { timestamp: "Today 2:15 PM", status: "completed", message: "Product push done" }
    ]
};

function attachServiceLogEvents() {
    document.querySelectorAll("tr[data-id] .view-log-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const row = e.target.closest("tr");
            const id = row.dataset.id;

            const logs = serviceLogs[id] || [];
            const body = document.getElementById("serviceLogBody");
            body.innerHTML = logs.length
                ? logs.map(log => `
                    <p><strong>${log.timestamp}</strong> – 
                    <span class="status ${log.status}">${log.status.toUpperCase()}</span> – 
                    ${log.message}</p>
                  `).join("")
                : "<p>No logs available for this service.</p>";

            document.getElementById("serviceLogModal").classList.add("modal-open");
        });
    });

    document.getElementById("closeServiceLogModal")?.addEventListener("click", () => {
        document.getElementById("serviceLogModal").classList.remove("modal-open");
    });
}

// ===================== INITIALIZE =====================
document.addEventListener("DOMContentLoaded", () => {
    if (currentPage === "index.html") {
        renderScrapers();
    } else {
        attachScraperEvents();
        attachServiceLogEvents(); // NEW
    }

    renderLogs();
});
