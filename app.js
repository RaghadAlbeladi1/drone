const mapCenter = [24.7136, 46.6753];
const map = L.map('map', {
  zoomControl: false,
  minZoom: 11,
  maxZoom: 18,
}).setView(mapCenter, 12.5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

L.control.zoom({ position: 'bottomright' }).addTo(map);

const droneMarkers = new Map();
const coverageLayers = new Map();
const vehicleMarkers = new Map();
const personMarkers = new Map();

const drones = [
  {
    id: 'RD-01',
    officer: 'Capt. Rania Haddad',
    battery: 86,
    altitude: 220,
    bandwidth: '4.8Gbps',
    lat: 24.7367,
    lng: 46.6985,
    coverage: 1600,
  },
  {
    id: 'RD-02',
    officer: 'Lt. Omar Al-Harith',
    battery: 73,
    altitude: 250,
    bandwidth: '5.1Gbps',
    lat: 24.6862,
    lng: 46.6681,
    coverage: 1800,
  },
  {
    id: 'RD-03',
    officer: 'Sgt. Dana Al-Qahtani',
    battery: 64,
    altitude: 205,
    bandwidth: '4.1Gbps',
    lat: 24.7235,
    lng: 46.6402,
    coverage: 1400,
  },
  {
    id: 'RD-04',
    officer: 'Maj. Samir Al-Faraj',
    battery: 58,
    altitude: 315,
    bandwidth: '5.7Gbps',
    lat: 24.7052,
    lng: 46.7264,
    coverage: 2000,
  },
];

const vehicles = [
  {
    plate: 'RJD-9821',
    location: 'King Fahd Rd / Exit 7',
    status: 'Medium',
    lat: 24.7455,
    lng: 46.6631,
  },
  {
    plate: 'KSA-4410',
    location: 'Diriyah perimeter',
    status: 'Low',
    lat: 24.7488,
    lng: 46.5503,
  },
  {
    plate: 'MZR-2275',
    location: 'Northern Ring Rd',
    status: 'High',
    lat: 24.7892,
    lng: 46.7386,
  },
];

const persons = [
  {
    name: 'Subject Delta',
    description: 'Black sedan, grey attire',
    status: 'High',
    lat: 24.713,
    lng: 46.675,
    lastSeen: '03:14 ago',
  },
  {
    name: 'Subject Echo',
    description: 'Courtyard Mall, blue jacket',
    status: 'Medium',
    lat: 24.7002,
    lng: 46.6831,
    lastSeen: '01:28 ago',
  },
  {
    name: 'Subject Kilo',
    description: 'Warehouse 42, Al Sulay',
    status: 'Low',
    lat: 24.7135,
    lng: 46.8152,
    lastSeen: 'Live',
  },
];

const officers = [
  {
    name: 'Capt. Rania Haddad',
    callSign: 'Falcon-1',
    status: 'Tracking sedan convoy',
    channel: 'Quantum slot A8',
  },
  {
    name: 'Lt. Omar Al-Harith',
    callSign: 'Sentinel-3',
    status: 'Thermal sweep Sector 9',
    channel: 'Quantum slot B2',
  },
  {
    name: 'Sgt. Dana Al-Qahtani',
    callSign: 'Watchtower-6',
    status: 'Shadowing Subject Echo',
    channel: 'Quantum slot D1',
  },
  {
    name: 'Maj. Samir Al-Faraj',
    callSign: 'Aegis-4',
    status: 'Coordinating mobile units',
    channel: 'Quantum slot C7',
  },
];

const messages = [
  {
    author: 'Falcon-1',
    content: 'Delta convoy reduced speed, escalating surveillance protocol.',
    timestamp: '22:34:08',
  },
  {
    author: 'Command',
    content: 'Mesh integrity verified. Maintain silent pairing.',
    timestamp: '22:34:51',
  },
  {
    author: 'Watchtower-6',
    content: 'Thermal contrast shows two additional heat signatures.',
    timestamp: '22:36:17',
  },
];

const metrics = [
  { label: 'Drone uptime', value: '99.991%' },
  { label: 'Mesh latency', value: '12 ms' },
  { label: 'Quantum handshakes', value: '642' },
  { label: 'Bandwidth', value: '27.4 Gbps' },
];

const threatWeights = { High: 3, Medium: 2, Low: 1 };

const droneGridEl = document.getElementById('drone-grid');
const vehicleListEl = document.getElementById('vehicle-list');
const personListEl = document.getElementById('person-list');
const officerGridEl = document.getElementById('officer-grid');
const messageFeedEl = document.getElementById('message-feed');
const metricsEl = document.getElementById('metrics');
const alertCountEl = document.getElementById('alert-count');
const composerInput = document.getElementById('composer-input');
const sendBtn = document.getElementById('send-btn');
const broadcastBtn = document.getElementById('broadcast-btn');

function getInitials(name = '') {
  return (name.match(/\b\w/g) || []).slice(0, 2).join('').toUpperCase();
}

function badgeClass(status) {
  const level = status.toLowerCase();
  if (level.includes('high')) return 'high';
  if (level.includes('medium')) return 'medium';
  return 'low';
}

function renderDroneGrid() {
  droneGridEl.innerHTML = drones
    .map(
      (drone) => `
        <article class="drone-card">
          <h3>${drone.id}</h3>
          <div class="drone-meta">${drone.officer}</div>
          <div class="drone-meta">Alt <strong>${drone.altitude} m</strong> · Batt <strong>${drone.battery}%</strong></div>
          <div class="drone-meta">Secure mesh ${drone.bandwidth}</div>
        </article>
      `
    )
    .join('');
}

function renderTrackLists() {
  vehicleListEl.innerHTML = vehicles
    .map(
      (vehicle) => `
        <article class="track-card">
          <div>
            <h3>${vehicle.plate}</h3>
            <div class="track-meta">${vehicle.location}</div>
          </div>
          <span class="badge ${badgeClass(vehicle.status)}">${vehicle.status}</span>
        </article>
      `
    )
    .join('');

  personListEl.innerHTML = persons
    .map(
      (person) => `
        <article class="track-card">
          <div>
            <h3>${person.name}</h3>
            <div class="track-meta">${person.description}</div>
          </div>
          <div class="track-meta" style="text-align:right">
            <span class="badge ${badgeClass(person.status)}">${person.status}</span>
            <span>${person.lastSeen}</span>
          </div>
        </article>
      `
    )
    .join('');
}

function renderOfficers() {
  officerGridEl.innerHTML = officers
    .map(
      (officer) => `
        <article class="officer-card">
          <strong>${officer.callSign}</strong>
          <div class="officer-meta">${officer.name}</div>
          <div class="officer-meta">${officer.status}</div>
          <div class="officer-meta">${officer.channel}</div>
        </article>
      `
    )
    .join('');
}

function renderMessages() {
  messageFeedEl.innerHTML = messages
    .slice(-6)
    .map(
      (msg) => `
        <div class="message">
          <strong>${msg.author}</strong>
          <div>${msg.content}</div>
          <small>${msg.timestamp}</small>
        </div>
      `
    )
    .join('');
  messageFeedEl.scrollTop = messageFeedEl.scrollHeight;
}

function renderMetrics() {
  metricsEl.innerHTML = metrics
    .map(
      (metric) => `
        <article class="metric-card">
          <span>${metric.label}</span>
          <strong>${metric.value}</strong>
        </article>
      `
    )
    .join('');
}

function updateAlertCount() {
  const highCount = [...vehicles, ...persons].reduce(
    (acc, item) => acc + (badgeClass(item.status) === 'high' ? 1 : 0),
    0
  );
  alertCountEl.textContent = `${highCount} critical`;
}

function createDivIcon(color, label) {
  return L.divIcon({
    className: 'intel-marker',
    html: `
      <div class="intel-marker__pulse" style="border-color:${color}"></div>
      <div class="intel-marker__core" style="background:${color}">${label}</div>
    `,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
  });
}

function ensureMarkers() {
  drones.forEach((drone) => {
    if (!droneMarkers.has(drone.id)) {
      const icon = createDivIcon('#46b8ff', getInitials(drone.id));
      const marker = L.marker([drone.lat, drone.lng], { icon }).addTo(map);
      const circle = L.circle([drone.lat, drone.lng], {
        radius: drone.coverage,
        color: '#46b8ff',
        weight: 1,
        opacity: 0.2,
        fillColor: '#46b8ff',
        fillOpacity: 0.08,
      }).addTo(map);
      marker.bindPopup(`Drone ${drone.id}<br/>Officer ${drone.officer}`);
      droneMarkers.set(drone.id, marker);
      coverageLayers.set(drone.id, circle);
    }
  });

  vehicles.forEach((vehicle) => {
    if (!vehicleMarkers.has(vehicle.plate)) {
      const marker = L.marker([vehicle.lat, vehicle.lng], {
        icon: createDivIcon('#f5a524', 'V'),
      }).addTo(map);
      marker.bindPopup(`${vehicle.plate}<br/>${vehicle.location}`);
      vehicleMarkers.set(vehicle.plate, marker);
    }
  });

  persons.forEach((person) => {
    if (!personMarkers.has(person.name)) {
      const marker = L.marker([person.lat, person.lng], {
        icon: createDivIcon('#ff5b6b', 'P'),
      }).addTo(map);
      marker.bindPopup(`${person.name}<br/>${person.description}`);
      personMarkers.set(person.name, marker);
    }
  });
}

function animateLayers() {
  drones.forEach((drone) => {
    const marker = droneMarkers.get(drone.id);
    const circle = coverageLayers.get(drone.id);
    if (marker && circle) {
      marker.setLatLng([drone.lat, drone.lng]);
      circle.setLatLng([drone.lat, drone.lng]);
    }
  });

  vehicles.forEach((vehicle) => {
    const marker = vehicleMarkers.get(vehicle.plate);
    if (marker) marker.setLatLng([vehicle.lat, vehicle.lng]);
  });

  persons.forEach((person) => {
    const marker = personMarkers.get(person.name);
    if (marker) marker.setLatLng([person.lat, person.lng]);
  });
}

function jitterCoordinate(value) {
  const delta = (Math.random() - 0.5) * 0.0015;
  return value + delta;
}

function tickSimulation() {
  drones.forEach((drone) => {
    drone.lat = jitterCoordinate(drone.lat);
    drone.lng = jitterCoordinate(drone.lng);
    drone.battery = Math.max(20, drone.battery - Math.random() * 0.1);
  });

  vehicles.forEach((vehicle) => {
    vehicle.lat = jitterCoordinate(vehicle.lat);
    vehicle.lng = jitterCoordinate(vehicle.lng);
  });

  persons.forEach((person) => {
    person.lat = jitterCoordinate(person.lat);
    person.lng = jitterCoordinate(person.lng);
  });

  animateLayers();
}

function attachEvents() {
  sendBtn.addEventListener('click', sendMessage);
  composerInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });

  broadcastBtn.addEventListener('click', () => {
    messages.push({
      author: 'Command',
      content: 'Emergency broadcast initiated. All units converge on Sector 14.',
      timestamp: new Date().toLocaleTimeString('en-GB'),
    });
    renderMessages();
  });
}

function sendMessage() {
  const content = composerInput.value.trim();
  if (!content) return;
  messages.push({
    author: 'Command',
    content,
    timestamp: new Date().toLocaleTimeString('en-GB'),
  });
  composerInput.value = '';
  renderMessages();
}

function init() {
  renderDroneGrid();
  renderTrackLists();
  renderOfficers();
  renderMessages();
  renderMetrics();
  updateAlertCount();
  ensureMarkers();
  animateLayers();
  attachEvents();
  setInterval(tickSimulation, 5000);
}

init();
