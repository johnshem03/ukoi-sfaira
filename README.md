# Ukoi Sfaira 🌍

A high-performance, interactive 3D honeycomb globe built with Three.js. Designed for web dashboards and mobile WebViews, Sfaira is optimized for real-time tracking of airplanes, maritime ships, and satellites.

## ✨ Features
* **Micro-Hex Geometry:** Renders 200,000 distinct geometric landmasses.
* **Mission Control Aesthetic:** Flat minimalist design with a soft atmospheric glow.
* **Real-Time Data Engine:** Instantly wipe and redraw tracking coordinates via JSON.
* **Auto-Adaptive:** Fluid window resizing and responsive dark/light mode toggles.

## 🚀 Installation

1. Clone the repository.
2. Ensure you have your `earth-mask.jpg` (black and white equirectangular map) in the `/public` folder.
3. Install dependencies and run the local server:
   ```bash
   npm install
   npm run dev

## 💻 Usage (Data Integration)

import { UkoiSfaira } from './Globe.js';

const container = document.getElementById('globe-container');
const sfaira = new UkoiSfaira(container, '/earth-mask.jpg');

// Array must contain lat, lon, and colorHex
const activeAssets = [
    { id: 'FLIGHT-772', lat: 14.5000, lon: 121.0000, colorHex: 0x00ff00 },
    { id: 'VESSEL-A', lat: 9.6000, lon: 123.9000, colorHex: 0xff0000 }
];

// Load the data into the engine
sfaira.loadTrackingData(activeAssets);