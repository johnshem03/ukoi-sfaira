import { UkoiSfaira } from './Globe.js';

document.getElementById('dynamic-year').textContent = new Date().getFullYear();

const container = document.getElementById('globe-container');
const sfaira = new UkoiSfaira(container, '/earth-mask.jpg');

document.getElementById('theme-btn').addEventListener('click', (e) => {
    sfaira.toggleTheme();
    document.body.classList.toggle('light-mode');
    const isPressed = e.currentTarget.getAttribute('aria-pressed') === 'true';
    e.currentTarget.setAttribute('aria-pressed', String(!isPressed));
});

document.getElementById('rotate-btn').addEventListener('click', (e) => {
    sfaira.toggleRotation();
    const isPressed = e.currentTarget.getAttribute('aria-pressed') === 'true';
    e.currentTarget.setAttribute('aria-pressed', String(!isPressed));
});

document.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
        return;
    }
    if (e.key.toLowerCase() === 't') {
        document.getElementById('theme-btn').click();
    } else if (e.key.toLowerCase() === 'r') {
        document.getElementById('rotate-btn').click();
    }
});

async function fetchLiveFleetData() {
    try {
        let fleetData = [];

        const issResponse = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
        const issData = await issResponse.json();
        
        fleetData.push({
            id: 'ISS-REALTIME',
            type: 'Satellite',
            lat: issData.latitude,
            lon: issData.longitude,
            colorHex: 0x00aaff
        });

        const localData = [
            { id: 'FLIGHT-MNL', lat: 14.509 + (Math.random() * 0.1), lon: 121.000 + (Math.random() * 0.1), colorHex: 0x00ff00 },
            { id: 'VESSEL-CEB', lat: 10.315 + (Math.random() * 0.1), lon: 123.885 + (Math.random() * 0.1), colorHex: 0xff0000 }
        ];

        fleetData = [...fleetData, ...localData];

        sfaira.loadTrackingData(fleetData);
        console.log("Fleet updated at", new Date().toLocaleTimeString());

    } catch (error) {
        console.error("Critical failure fetching fleet data:", error);
    }
}

setTimeout(() => {
    fetchLiveFleetData();
}, 1000);

setInterval(fetchLiveFleetData, 5000);