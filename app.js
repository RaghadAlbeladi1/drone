const riyadh = [24.7136, 46.6753];

const map = L.map('map', {
  zoomControl: false,
  attributionControl: false,
}).setView(riyadh, 12.4);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  maxZoom: 20,
}).addTo(map);

L.control
  .zoom({
    position: 'bottomright',
  })
  .addTo(map);

const drones = [
  {
    id: 'Falcon-1',
    officer: 'Lina Al Harbi',
    coords: [24.7302, 46.6705],
    battery: 86,
    altitude: 280,
    mission: 'Car Shadow',
    coverage: 1100,
  },
  {
    id: 'Falcon-2',
    officer: 'Saeed Al Naim',
    coords: [24.7011, 46.7241],
    battery: 62,
    altitude: 190,
    mission: 'Crowd Sweep',
    coverage: 900,
  },
  {
    id: 'Falcon-3',
    officer: 'Rania Al Qassim',
    coords: [24.6925, 46.6488],
    battery: 78,
    altitude: 320,
    mission: 'Convoy Escort',
    coverage: 1400,
  },
  {
    id: 'Falcon-4',
    officer: 'Omar Al Dossary',
    coords: [24.744, 46.7044],
    battery: 41,
    altitude: 230,
    mission: 'Thermal Scan',
    coverage: 1000,
  },
];

const vehicles = [
  {
    plate: 'RJ-5297',
    location: 'King Fahd Rd · Exit 14',
    status: 'Shadowed',
    threat: 'medium',
    speed: '78 km/h',
    assigned: 'Falcon-1',
  },
  {
    plate: 'HS-8812',
    location: 'Al Olaya St · Tower 8',
    status: 'Tagged',
    threat: 'low',
    speed: '54 km/h',
    assigned: 'Falcon-3',
  },
  {
    plate: 'LM-3345',
    location: 'Eastern Ring Rd',
    status: 'Intercept ready',
    threat: 'high',
    speed: '102 km/h',
    assigned: 'Falcon-4',
  },
];

const persons = [
  {
    name: 'Male · Grey jacket',
    lastSeen: 'Riyadh Gallery',
    status: 'Escorted',
    threat: 'low',
    assigned: 'Falcon-2',
  },
  {
    name: 'Female · Black abaya',
    lastSeen: 'Diplomatic Quarter',
    status: 'Under watch',
    threat: 'medium',
    assigned: 'Falcon-3',
  },
  {
    name: 'Male · Red cap',
    lastSeen: 'King Khalid Rd',
    status: 'Missing',
    threat: 'high',
    assigned: 'Falcon-1',
  },
];

const threatFeed = [
  {
    id: 'ALPHA-22',
    detail: 'High-speed convoy attempted to break formation.',
    level: 'high',
    time: '19:42',
  },
  {
    id: 'BRAVO-07',
    detail: 'Thermal anomaly detected near secure compound.',
    level: 'medium',
    time: '19:36',
  },
  {
    id: 'CHARLIE-19',
    detail: 'Crowd density spike in square C2.',
    level: 'low',
    time: '19:31',
  },
];

const commsLog = [
  {
    channel: 'Falcon-2',
    text: 'Crowd dispersal complete. Relocating to plaza perimeter.',
    time: '19:44:11',
  },
  {
    channel: 'All Units',
    text: 'Quantum channel locked. Maintain silent mode, confirm with haptic ping.',
    time: '19:43:20',
  },
  {
    channel: 'Falcon-4',
    text: 'Thermal scan identifies two heat signatures on roof B17.',
    time: '19:42:52',
  },
];

const droneMarkers = drones.map((drone) => {
  const marker = L.marker(drone.coords, {
    icon: createIcon('drone'),
  }).addTo(map);

  marker.bindPopup(`<strong>${drone.id}</strong><br>Officer: ${drone.officer}<br>Mission: ${drone.mission}`);

  const coverage = L.circle(drone.coords, {
    radius: drone.coverage,
    color: '#48d8ff',
    opacity: 0.4,
    weight: 1,
    fillOpacity: 0.08,
  }).addTo(map);

  return { marker, coverage };
});

const vehicleMarkers = vehicles.map((vehicle) => {
  const coords = jitterCoords(riyadh);
  const marker = L.marker(coords, {
    icon: createIcon('vehicle'),
  }).addTo(map);
  marker.bindPopup(
    `<strong>${vehicle.plate}</strong><br>Status: ${vehicle.status}<br>Assigned: ${vehicle.assigned}`
  );
  return marker;
});

const personMarkers = persons.map((person) => {
  const coords = jitterCoords(riyadh);
  const marker = L.marker(coords, {
    icon: createIcon('person'),
  }).addTo(map);
  marker.bindPopup(`<strong>${person.name}</strong><br>Status: ${person.status}`);
  return marker;
});

renderTracking();
renderDroneFleet();
renderThreats();
renderComms();
updateClock();

setInterval(updateClock, 1000);
setInterval(simulateTelemetry, 4000);

document.getElementById('commsForm').addEventListener('submit', (evt) => {
  evt.preventDefault();
  const channel = document.getElementById('channelSelect').value;
  const text = document.getElementById('messageInput').value.trim();
  if (!text) return;
  const stamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
  commsLog.unshift({
    channel,
    text,
    time: stamp,
  });
  renderComms();
  evt.target.reset();
});

function renderTracking() {
  const vehicleList = document.getElementById('vehicleList');
  const personList = document.getElementById('personList');

  vehicleList.innerHTML = vehicles
    .map(
      (vehicle) => `
        <article class="track-item">
          <div class="track-top">
            <strong>${vehicle.plate}</strong>
            <span class="threat ${vehicle.threat}">${vehicle.status}</span>
          </div>
          <div class="track-meta">
            <span>${vehicle.location}</span>
            <span>${vehicle.speed}</span>
          </div>
          <div class="track-meta">
            <span>Drone: ${vehicle.assigned}</span>
            <span>${vehicle.threat.toUpperCase()} risk</span>
          </div>
        </article>
      `
    )
    .join('');

  personList.innerHTML = persons
    .map(
      (person) => `
        <article class="track-item">
          <div class="track-top">
            <strong>${person.name}</strong>
            <span class="threat ${person.threat}">${person.status}</span>
          </div>
          <div class="track-meta">
            <span>Last seen: ${person.lastSeen}</span>
            <span>${person.threat.toUpperCase()} priority</span>
          </div>
          <div class="track-meta">
            <span>Drone: ${person.assigned}</span>
            <span>Secure channel</span>
          </div>
        </article>
      `
    )
    .join('');
}

function renderDroneFleet() {
  const table = document.getElementById('droneTable');
  table.innerHTML = drones
    .map(
      (drone) => `
        <article class="drone-card">
          <header class="track-top">
            <strong>${drone.id}</strong>
            <span>${safeInitials(drone.officer)}</span>
          </header>
          <div class="drone-meta">
            <span>Officer</span>
            <span>${drone.officer}</span>
          </div>
          <div class="drone-meta">
            <span>Mission</span>
            <span>${drone.mission}</span>
          </div>
          <div class="drone-meta">
            <span>Altitude</span>
            <span>${drone.altitude} m</span>
          </div>
          <div class="meter">
            <span style="width:${drone.battery}%"></span>
          </div>
          <div class="drone-meta">
            <span>Battery</span>
            <span>${drone.battery}%</span>
          </div>
        </article>
      `
    )
    .join('');
}

function renderThreats() {
  const list = document.getElementById('threatList');
  list.innerHTML = threatFeed
    .map(
      (item) => `
        <li class="threat-item">
          <div>
            <strong>${item.id}</strong>
            <p>${item.detail}</p>
          </div>
          <span>${item.time}</span>
        </li>
      `
    )
    .join('');
}

function renderComms() {
  const feed = document.getElementById('commsFeed');
  feed.innerHTML = commsLog
    .map(
      (msg) => `
        <article class="message">
          <strong>
            <span>${msg.channel}</span>
            <span>${msg.time}</span>
          </strong>
          <small>Payload hash ${encrypt(msg.text)}</small>
          <p>${msg.text}</p>
        </article>
      `
    )
    .join('');
}

function simulateTelemetry() {
  drones.forEach((drone, idx) => {
    drone.coords = jitterCoords(drone.coords, 0.01);
    drone.battery = Math.max(18, drone.battery - Math.random() * 2);
    drone.altitude = Math.max(150, Math.min(420, drone.altitude + (Math.random() - 0.5) * 10));

    const layer = droneMarkers[idx];
    layer.marker.setLatLng(drone.coords);
    layer.coverage.setLatLng(drone.coords);

    if (Math.random() > 0.7) {
      drone.mission = ['Car Shadow', 'Perimeter', 'Thermal Scan', 'Escort'][Math.floor(Math.random() * 4)];
    }
  });

  vehicles.forEach((vehicle, idx) => {
    const newPos = jitterCoords(vehicleMarkers[idx].getLatLng(), 0.008);
    vehicleMarkers[idx].setLatLng(newPos);
    if (Math.random() > 0.6) {
      vehicle.speed = `${Math.floor(60 + Math.random() * 50)} km/h`;
    }
  });

  persons.forEach((person, idx) => {
    const newPos = jitterCoords(personMarkers[idx].getLatLng(), 0.006);
    personMarkers[idx].setLatLng(newPos);
  });

  renderTracking();
  renderDroneFleet();
}

function updateClock() {
  const element = document.getElementById('syncClock');
  if (!element) return;
  const now = new Date();
  element.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
}

function createIcon(type) {
  return L.divIcon({
    className: '',
    html: `<span class="marker ${type}"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function jitterCoords(origin, variance = 0.012) {
  if (Array.isArray(origin)) {
    const [lat, lng] = origin;
    return [
      lat + (Math.random() - 0.5) * variance,
      lng + (Math.random() - 0.5) * variance * 1.8,
    ];
  }
  return origin;
}

function safeInitials(name) {
  if (!name || typeof name !== 'string') return '—';
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function encrypt(text) {
  try {
    const encoded = btoa(unescape(encodeURIComponent(text)));
    return encoded.slice(0, 10) + '…';
  } catch {
    return 'secure';
  }
}
