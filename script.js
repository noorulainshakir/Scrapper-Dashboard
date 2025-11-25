// Temporary scraper data (later this will come from API)
const scrapers = [
    {
        id: "001",
        name: "Ecommerce Scraper",
        status: "stopped",
        lastRun: "Not Available",
        nextRun: "Not Scheduled"
    },
    {
        id: "002",
        name: "News Scraper",
        status: "running",
        lastRun: "Today 4:20 PM",
        nextRun: "Today 6:00 PM"
    },
    {
        id: "003",
        name: "Real Estate Scraper",
        status: "scheduled",
        lastRun: "Today 3:00 PM",
        nextRun: "Daily at 2:00 AM"
    },
    {
        id: "004",
        name: "Finance Scraper",
        status: "error",
        lastRun: "Today 1:10 PM",
        nextRun: "--"
    }
];


function renderScrapers() {
    const container = document.getElementById("scraperList");
    container.innerHTML = "";

    scrapers.forEach(scraper => {
        container.innerHTML += `
            <div class="scraper-card">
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


console.log("Scraper Dashboard Loaded");

const startButtons = document.querySelectorAll(".start-btn");
const stopButtons = document.querySelectorAll(".stop-btn");

startButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Scraper Started!");
    });
});

stopButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Scraper Stopped!");
    });
});
