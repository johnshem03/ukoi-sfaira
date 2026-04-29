import { UkoiSfaira } from './Globe.js';

document.getElementById('dynamic-year').textContent = new Date().getFullYear();

const container = document.getElementById('globe-container');
const sfaira = new UkoiSfaira(container, '/earth-mask.jpg');

document.getElementById('theme-btn').addEventListener('click', () => {
    sfaira.toggleTheme();
    document.body.classList.toggle('light-mode');
});

document.getElementById('rotate-btn').addEventListener('click', () => {
    sfaira.toggleRotation();
});

// =============================================================
// THE REAL-WORLD DATA ENGINE
// =============================================================

async function fetchLiveFleetData() {
    try {
        let fleetData = [];

        // 1. FETCH REAL SATELLITE DATA (The International Space Station)
        // This makes an actual network request to an open API
        const issResponse = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
        const issData = await issResponse.json();
        
        fleetData.push({
            id: 'ISS-REALTIME',
            type: 'Satellite',
            lat: issData.latitude,
            lon: issData.longitude,
            colorHex: 0x00aaff // Blue for satellites
        });

        // 2. FETCH LOCAL AVIATION & MARITIME DATA 
        // (Simulating a fetch from your local PHIVOLCS/PAGASA/Transport backend)
        const localData = [
            { id: 'FLIGHT-MNL', lat: 14.509 + (Math.random() * 0.1), lon: 121.000 + (Math.random() * 0.1), colorHex: 0x00ff00 },
            { id: 'VESSEL-CEB', lat: 10.315 + (Math.random() * 0.1), lon: 123.885 + (Math.random() * 0.1), colorHex: 0xff0000 }
        ];

        // Combine all data streams into one array
        fleetData = [...fleetData, ...localData];

        // 3. SEND TO THE GLOBE ENGINE
        sfaira.loadTrackingData(fleetData);
        console.log("Fleet updated at", new Date().toLocaleTimeString());

    } catch (error) {
        console.error("Critical failure fetching fleet data:", error);
    }
}

// Give the globe 1 second to build the honeycomb, then do the first data pull
setTimeout(() => {
    fetchLiveFleetData();
}, 1000);

// Set up a radar ping: Fetch fresh coordinates from the internet every 5 seconds
setInterval(fetchLiveFleetData, 5000);