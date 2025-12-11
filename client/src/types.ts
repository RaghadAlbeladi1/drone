export type DroneStatus = 'active' | 'standby' | 'returning' | 'offline' | 'shutting_down';
export type ThreatLevel = 'low' | 'medium' | 'high';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Drone {
  id: string;
  name: string;
  status: DroneStatus;
  battery: number;
  altitude: number;
  officerId: string;
  location: Coordinates;
  tracking: boolean;
  recording: boolean;
  lastCommand: string;
  videoFeed: string;
}

export interface Target {
  id: string;
  type: 'vehicle' | 'person';
  identifier: string;
  description: string;
  threatLevel: ThreatLevel;
  lastSeen: string;
  location: Coordinates;
  assignedDroneId: string | null;
}

export interface Officer {
  id: string;
  name: string;
  role: string;
  status: string;
  channel: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  channel: string;
  body: string;
  priority: string;
  timestamp: string;
}

export interface Alert {
  id: string;
  title: string;
  detail: string;
  severity: 'info' | 'warning' | 'critical';
  timestamp: string;
}

export interface OperationEntry {
  id: string;
  type: string;
  label: string;
  metadata: Record<string, unknown>;
  timestamp: string;
}

export interface SystemMeta {
  grid: boolean;
  coverageRadius: number;
  lastSync: string;
}

export interface CommandCenterState {
  drones: Drone[];
  targets: Target[];
  officers: Officer[];
  messages: Message[];
  alerts: Alert[];
  operationLog: OperationEntry[];
  systemMeta: SystemMeta;
}

export type TabKey = 'map' | 'tracking' | 'communications';

export interface Toast {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info' | 'warning';
}
