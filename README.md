# Riyadh Drone Security Command

An interactive command-center dashboard that visualizes live drone patrols over Riyadh, tracks vehicles and persons of interest, and powers encrypted mesh communications between officers.

## Features
- **Live Riyadh map** powered by Leaflet + OpenStreetMap tiles with animated drone, vehicle, and person markers plus coverage radius overlays.
- **Drone status overlay** highlighting officer assignments, altitude, battery life, and secure bandwidth.
- **Threat tracking panels** for vehicles and individuals with color-coded badges, locations, and recency.
- **Secure communications hub** featuring officer roster, encrypted chat feed, emergency broadcast trigger, and quantum channel indicators.
- **System diagnostics** summarizing uptime, mesh latency, quantum key exchanges, and bandwidth.

## Getting Started
1. Use any static web server (or open `index.html` directly) inside the repository root.
2. Ensure you have internet access so the Leaflet CDN and OpenStreetMap tiles can load.
3. Interact with the dashboard:
   - Watch drones, vehicles, and people move as the simulation refreshes every 5 seconds.
   - Click markers to view details, or trigger an emergency broadcast from the communications panel.
   - Send secure directives in the message composer; new messages stream into the encrypted feed.

No build tooling is required—everything runs in the browser.
