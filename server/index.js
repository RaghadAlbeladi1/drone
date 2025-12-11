import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

const officers = [
  { id: 'ofc-01', name: 'Lt. Ava Brooks', role: 'Air Support Lead', status: 'online', channel: 'alpha' },
  { id: 'ofc-02', name: 'Sgt. Noah Ray', role: 'Field Commander', status: 'online', channel: 'alpha' },
  { id: 'ofc-03', name: 'Agent Riley Chen', role: 'Intel Analyst', status: 'standby', channel: 'intel' },
  { id: 'ofc-04', name: 'Cmdr. Mason Lee', role: 'Tactical Advisor', status: 'online', channel: 'command' }
];

const drones = [
  {
    id: 'dr-001',
    name: 'Sentinel-01',
    status: 'active',
    battery: 82,
    altitude: 120,
    officerId: 'ofc-01',
    location: { lat: 37.776, lng: -122.417 },
    tracking: true,
    recording: true,
    lastCommand: 'Surveillance sweep',
    videoFeed: 'https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4'
  },
  {
    id: 'dr-002',
    name: 'Sentinel-02',
    status: 'standby',
    battery: 63,
    altitude: 60,
    officerId: 'ofc-02',
    location: { lat: 37.771, lng: -122.423 },
    tracking: false,
    recording: false,
    lastCommand: 'Holding pattern',
    videoFeed: 'https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4'
  },
  {
    id: 'dr-003',
    name: 'Sentinel-03',
    status: 'active',
    battery: 44,
    altitude: 200,
    officerId: 'ofc-03',
    location: { lat: 37.782, lng: -122.412 },
    tracking: true,
    recording: false,
    lastCommand: 'Shadow target #27',
    videoFeed: 'https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4'
  },
  {
    id: 'dr-004',
    name: 'Sentinel-04',
    status: 'active',
    battery: 91,
    altitude: 150,
    officerId: 'ofc-04',
    location: { lat: 37.767, lng: -122.41 },
    tracking: false,
    recording: false,
    lastCommand: 'Recon perimeter',
    videoFeed: 'https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4'
  }
];

const targets = [
  {
    id: 'target-vehicle-01',
    type: 'vehicle',
    identifier: '7RTN201',
    description: 'Black SUV fleeing eastbound',
    threatLevel: 'high',
    lastSeen: '3 mins ago',
    location: { lat: 37.7749, lng: -122.4194 },
    assignedDroneId: 'dr-001'
  },
  {
    id: 'target-person-01',
    type: 'person',
    identifier: 'Suspect A',
    description: 'Individual in red jacket',
    threatLevel: 'medium',
    lastSeen: '1 min ago',
    location: { lat: 37.779, lng: -122.414 },
    assignedDroneId: 'dr-003'
  }
];

const messages = [
  {
    id: uuidv4(),
    senderId: 'ofc-01',
    senderName: 'Lt. Ava Brooks',
    channel: 'alpha',
    body: 'Sentinel-01 has visual confirmation of the target vehicle.',
    timestamp: new Date().toISOString(),
    priority: 'normal'
  }
];

const alerts = [
  {
    id: uuidv4(),
    title: 'Tracking lock',
    detail: 'Drone Sentinel-01 is maintaining lock on target vehicle.',
    severity: 'info',
    timestamp: new Date().toISOString()
  }
];

const operationLog = [];

const systemMeta = {
  grid: true,
  coverageRadius: 5.2,
  lastSync: new Date().toISOString()
};

const mutateLocation = (value) => {
  const delta = (Math.random() - 0.5) * 0.0025;
  return value + delta;
};

setInterval(() => {
  drones.forEach((drone) => {
    if (drone.status === 'active' && drone.tracking) {
      drone.location.lat = mutateLocation(drone.location.lat);
      drone.location.lng = mutateLocation(drone.location.lng);
      drone.battery = Math.max(drone.battery - 0.2, 5);
    }
  });

  systemMeta.lastSync = new Date().toISOString();
}, 3000);

const findDrone = (id) => drones.find((drone) => drone.id === id);

const buildState = () => ({
  drones,
  targets,
  officers,
  messages,
  alerts,
  systemMeta,
  operationLog
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/api/state', (_req, res) => {
  res.json(buildState());
});

app.get('/api/drones', (_req, res) => {
  res.json(drones);
});

app.get('/api/targets', (_req, res) => {
  res.json(targets);
});

app.get('/api/messages', (_req, res) => {
  res.json(messages);
});

app.get('/api/operations', (_req, res) => {
  res.json(operationLog);
});

app.post('/api/targets', (req, res) => {
  const { type, identifier, description, threatLevel, location } = req.body;
  if (!type || !identifier) {
    return res.status(400).json({ error: 'type and identifier are required' });
  }

  const newTarget = {
    id: uuidv4(),
    type,
    identifier,
    description: description || 'New target',
    threatLevel: threatLevel || 'low',
    lastSeen: 'just now',
    location: location || { lat: 37.7749, lng: -122.4194 },
    assignedDroneId: null
  };

  targets.push(newTarget);
  alerts.unshift({
    id: uuidv4(),
    title: `Tracking ${type}`,
    detail: `${identifier} added to watchlist`,
    severity: 'warning',
    timestamp: new Date().toISOString()
  });

  res.status(201).json(newTarget);
});

app.post('/api/messages', (req, res) => {
  const { senderId, body, channel = 'alpha', priority = 'normal' } = req.body;
  const officer = officers.find((o) => o.id === senderId);

  if (!body) {
    return res.status(400).json({ error: 'Message body required' });
  }

  const message = {
    id: uuidv4(),
    senderId: senderId || 'system',
    senderName: officer?.name || 'Command',
    channel,
    body,
    priority,
    timestamp: new Date().toISOString()
  };

  messages.push(message);
  res.status(201).json(message);
});

app.post('/api/operations', (req, res) => {
  const { type, label, metadata } = req.body;
  if (!type || !label) {
    return res.status(400).json({ error: 'type and label required' });
  }

  const entry = {
    id: uuidv4(),
    type,
    label,
    metadata: metadata || {},
    timestamp: new Date().toISOString()
  };

  operationLog.unshift(entry);
  res.status(201).json(entry);
});

app.post('/api/drones/:id/command', (req, res) => {
  const { id } = req.params;
  const { action, payload } = req.body;
  const drone = findDrone(id);

  if (!drone) {
    return res.status(404).json({ error: 'Drone not found' });
  }

  switch (action) {
    case 'navigate': {
      const { lat, lng } = payload || {};
      if (typeof lat !== 'number' || typeof lng !== 'number') {
        return res.status(400).json({ error: 'lat/lng required' });
      }
      drone.location = { lat, lng };
      drone.lastCommand = `Navigate to ${lat.toFixed(3)}, ${lng.toFixed(3)}`;
      break;
    }
    case 'start_tracking':
      drone.tracking = true;
      drone.status = 'active';
      drone.lastCommand = 'Tracking engaged';
      break;
    case 'return_base':
      drone.tracking = false;
      drone.status = 'returning';
      drone.lastCommand = 'Returning to base';
      break;
    case 'record':
      drone.recording = true;
      drone.lastCommand = 'Recording enabled';
      break;
    case 'stop_record':
      drone.recording = false;
      drone.lastCommand = 'Recording stopped';
      break;
    case 'snapshot':
      drone.lastCommand = 'Snapshot captured';
      break;
    default:
      return res.status(400).json({ error: 'Unsupported action' });
  }

  operationLog.unshift({
    id: uuidv4(),
    type: 'drone-command',
    label: `${action} issued to ${drone.name}`,
    metadata: { droneId: drone.id, action, payload },
    timestamp: new Date().toISOString()
  });

  res.json({ message: 'Command acknowledged', drone });
});

app.post('/api/drones/:id/shutdown', async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;
  const drone = findDrone(id);

  if (!drone) {
    return res.status(404).json({ error: 'Drone not found' });
  }

  if (!reason) {
    return res.status(400).json({ error: 'Shutdown reason required' });
  }

  drone.status = 'shutting_down';
  drone.lastCommand = `Emergency shutdown requested: ${reason}`;
  operationLog.unshift({
    id: uuidv4(),
    type: 'shutdown-init',
    label: `Shutdown requested for ${drone.name}`,
    metadata: { droneId: drone.id, reason },
    timestamp: new Date().toISOString()
  });

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const failed = Math.random() < 0.05;
  if (failed) {
    drone.status = 'active';
    drone.lastCommand = 'Shutdown aborted: hardware fault';
    operationLog.unshift({
      id: uuidv4(),
      type: 'shutdown-failed',
      label: `${drone.name} shutdown aborted`,
      metadata: { droneId: drone.id },
      timestamp: new Date().toISOString()
    });
    return res.status(500).json({ error: 'Shutdown failed. Manual override required.' });
  }

  drone.status = 'offline';
  drone.tracking = false;
  drone.recording = false;
  drone.altitude = 0;
  drone.battery = Math.max(drone.battery - 2, 0);
  drone.lastCommand = 'Emergency shutdown complete';

  alerts.unshift({
    id: uuidv4(),
    title: 'Emergency shutdown',
    detail: `${drone.name} taken offline`,
    severity: 'critical',
    timestamp: new Date().toISOString()
  });

  operationLog.unshift({
    id: uuidv4(),
    type: 'shutdown-complete',
    label: `${drone.name} offline`,
    metadata: { droneId: drone.id },
    timestamp: new Date().toISOString()
  });

  res.json({
    message: 'Drone safely shutdown',
    drone
  });
});

app.listen(PORT, () => {
  console.log(`Drone security backend running on http://localhost:${PORT}`);
});
