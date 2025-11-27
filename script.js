// ===================== TEMPORARY SCRAPER DATA =====================
const scrapers = [
    { id: "001", name: "Ecommerce Scraper", status: "stopped", lastRun: "Not Available", nextRun: "Not Scheduled" },
    { id: "002", name: "News Scraper", status: "running", lastRun: "Today 4:20 PM", nextRun: "Today 6:00 PM" },
    { id: "003", name: "Real Estate Scraper", status: "scheduled", lastRun: "Today 3:00 PM", nextRun: "Daily at 2:00 AM" },
    { id: "004", name: "Finance Scraper", status: "error", lastRun: "Today 1:10 PM", nextRun: "--" }
];

// ===================== RENDER SCRAPERS (CARD VIEW) =====================
function renderScrapers() {
    const container = document.getElementById("scraperList");
    if (!container) return;
    container.innerHTML = "";

    scrapers.forEach(scraper => {
        container.innerHTML += `
            <div class="scraper-card" data-id="${scraper.id}">
                <h3>${scraper.name}</h3>
                <p>ID: ${scraper.id}</p>
                <p>Status: <span class="status ${scraper.status}">${scraper.status.toUpperCase()}</span></p>
                <p>Last Run: ${scraper.lastRun}</p>
                <p>Next Run: ${scraper.nextRun}</p>
                <div class="actions">
                    <button class="start-btn ${scraper.status === 'running' ? 'disabled' : ''}" onclick="startScraper('${scraper.id}')">Start</button>
                    <button class="stop-btn ${scraper.status !== 'running' ? 'disabled' : ''}" onclick="stopScraper('${scraper.id}')">Stop</button>
                </div>
            </div>
        `;
    });
}
renderScrapers();

// ===================== START / STOP FUNCTIONS =====================
function startScraper(id) {
    scrapers.forEach(scraper => {
        if (scraper.id === id) {
            scraper.status = "running";
            scraper.lastRun = "Just now";
        }
    });
    renderScrapers();
}

function stopScraper(id) {
    scrapers.forEach(scraper => {
        if (scraper.id === id) {
            scraper.status = "stopped";
        }
    });
    renderScrapers();
}

// ===================== SCHEDULES TABLE LOGIC =====================
document.addEventListener("DOMContentLoaded", () => {
    const rows = document.querySelectorAll(".styled-table tbody tr");

    rows.forEach(row => {
        const startBtn = row.querySelector(".start-btn");
        const stopBtn = row.querySelector(".stop-btn");
        const editBtn = row.querySelector(".edit-schedule-btn");
        const removeBtn = row.querySelector(".remove-schedule-btn");
        const statusSpan = row.querySelector(".status");

        // START BUTTON
        startBtn?.addEventListener("click", () => {
            statusSpan.textContent = "Starting...";
            statusSpan.className = "status loading";
            startBtn.disabled = true;
            stopBtn.disabled = true;
            setTimeout(() => {
                statusSpan.textContent = "Running";
                statusSpan.className = "status running";
                startBtn.disabled = true;
                stopBtn.disabled = false;
            }, 1000);
        });

        // STOP BUTTON
        stopBtn?.addEventListener("click", () => {
            statusSpan.textContent = "Stopping...";
            statusSpan.className = "status loading";
            startBtn.disabled = true;
            stopBtn.disabled = true;
            setTimeout(() => {
                statusSpan.textContent = "Stopped";
                statusSpan.className = "status stopped";
                startBtn.disabled = false;
                stopBtn.disabled = true;
            }, 1000);
        });

        // EDIT BUTTON
        editBtn?.addEventListener("click", () => {
            const row = editBtn.closest("tr");
            const id = row.dataset.id;
            const name = row.querySelector("td:nth-child(2)").textContent;
            const freqCell = row.querySelector(".frequency").textContent.toLowerCase();

            document.getElementById("schedScraperId").value = id;
            document.getElementById("schedScraperName").value = name;

            const freqSelect = document.getElementById("schedFreq");
            const cronInput = document.getElementById("schedCron");

            freqSelect.value = "one-time";
            cronInput.value = "";
            cronInput.disabled = true;

            if (freqCell.includes("daily")) freqSelect.value = "daily";
            else if (freqCell.includes("hourly")) freqSelect.value = "hourly";
            else if (freqCell.includes("weekly")) freqSelect.value = "weekly";
            else if (freqCell.includes("cron")) {
                freqSelect.value = "custom";
                cronInput.disabled = false;
                cronInput.value = freqCell.replace("Cron: ", "");
            }

            document.getElementById("scheduleModal").classList.add("modal-open");
        });

        // REMOVE BUTTON
        removeBtn?.addEventListener("click", () => {
            const row = removeBtn.closest("tr");
            const nextRunCell = row.querySelector(".next-run");
            const freqCell = row.querySelector(".frequency");

            if (nextRunCell) nextRunCell.textContent = "--";
            if (freqCell) freqCell.textContent = "None";

            const toast = document.getElementById("toast");
            toast.textContent = "Schedule removed";
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 1800);
        });
    });

    // CANCEL MODAL
    document.getElementById("cancelScheduleBtn")?.addEventListener("click", () => {
        document.getElementById("scheduleModal").classList.remove("modal-open");
    });

    // SAVE MODAL
    document.getElementById("saveScheduleBtn")?.addEventListener("click", () => {
        const id = document.getElementById("schedScraperId").value;
        const freq = document.getElementById("schedFreq").value;
        const cron = document.getElementById("schedCron").value;

        const row = document.querySelector(`.styled-table tbody tr[data-id="${id}"]`);
        if (!row) return;

        const freqCell = row.querySelector(".frequency");
        const nextRunCell = row.querySelector(".next-run");

        if (freqCell) freqCell.textContent = freq === "custom" ? `Cron: ${cron}` : freq.charAt(0).toUpperCase() + freq.slice(1);
        if (nextRunCell) nextRunCell.textContent = "Updated";

        document.getElementById("scheduleModal").classList.remove("modal-open");

        const toast = document.getElementById("toast");
        toast.textContent = "Schedule saved";
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 1800);
    });
});

// ===================== UNIVERSAL SCHEDULE BUTTON HANDLER =====================
document.addEventListener("click", (e) => {
    if (e.target && e.target.classList.contains("schedule-btn")) {
        const btn = e.target;
        const row = btn.closest("tr") || btn.closest(".scraper-card");
        if (!row) return;

        const id = row.dataset.id;
        const name = row.querySelector("td:nth-child(2)")?.textContent || row.querySelector("h3")?.textContent;

        document.getElementById("schedScraperId").value = id;
        document.getElementById("schedScraperName").value = name;
        document.getElementById("scheduleModal").classList.add("modal-open");
    }
});


// ===================== LOGS PAGE =====================
console.log("Logs Dashboard Loaded");

// Static log data (temporary)
const logs = [
    { id: "001", name: "Ecommerce Scraper", status: "completed", timestamp: "Today 4:20 PM", error: "-" },
    { id: "002", name: "News Scraper", status: "failed", timestamp: "Today 3:50 PM", error: "Timeout Error" },
    { id: "003", name: "Real Estate Scraper", status: "completed", timestamp: "Today 3:00 PM", error: "-" },
    { id: "004", name: "Finance Scraper", status: "running", timestamp: "Today 1:10 PM", error: "-" }
];

// Function to render logs table
function renderLogs() {
    const tbody = document.getElementById("logsTableBody");
    if (!tbody) return;

    tbody.innerHTML = "";
    logs.forEach(log => {
        tbody.innerHTML += `
            <tr data-id="${log.id}">
                <td>${log.id}</td>
                <td>${log.name}</td>
                <td><span class="status ${log.status}">${log.status.toUpperCase()}</span></td>
                <td>${log.timestamp}</td>
                <td>${log.error}</td>
                <td>
                    <button class="view-log-btn">View</button>
                </td>
            </tr>
        `;
    });

    // Add click events for view buttons
    const viewButtons = document.querySelectorAll(".view-log-btn");
    viewButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const row = btn.closest("tr");
            const logId = row.dataset.id;
            const logData = logs.find(l => l.id === logId);

            const modalBody = document.getElementById("modalBody");
            modalBody.innerHTML = `
                <p><strong>Scraper ID:</strong> ${logData.id}</p>
                <p><strong>Name:</strong> ${logData.name}</p>
                <p><strong>Status:</strong> ${logData.status.toUpperCase()}</p>
                <p><strong>Timestamp:</strong> ${logData.timestamp}</p>
                <p><strong>Error:</strong> ${logData.error}</p>
            `;

            document.getElementById("logModal").classList.add("modal-open");
        });
    });
}

// Close modal
document.getElementById("closeLogModal")?.addEventListener("click", () => {
    document.getElementById("logModal").classList.remove("modal-open");
});

// Refresh button functionality
document.getElementById("refreshBtn")?.addEventListener("click", () => {
    renderLogs(); // re-render static logs for now
});

// Initial render
renderLogs();

