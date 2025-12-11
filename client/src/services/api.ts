import type { CommandCenterState, Drone, Message, OperationEntry, Target } from '../types';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};

export const fetchState = () => request<CommandCenterState>('/api/state');
export const fetchOperations = () => request<OperationEntry[]>('/api/operations');
export const addTarget = (payload: Partial<Target>) =>
  request<Target>('/api/targets', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const sendMessage = (payload: Partial<Message>) =>
  request<Message>('/api/messages', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const logOperation = (payload: Partial<OperationEntry>) =>
  request<OperationEntry>('/api/operations', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const sendDroneCommand = (
  id: string,
  payload: { action: string; data?: Record<string, unknown> }
) =>
  request<{ message: string; drone: Drone }>(`/api/drones/${id}/command`, {
    method: 'POST',
    body: JSON.stringify({ action: payload.action, payload: payload.data })
  });

export const shutdownDrone = (id: string, reason: string) =>
  request<{ message: string; drone: Drone }>(`/api/drones/${id}/shutdown`, {
    method: 'POST',
    body: JSON.stringify({ reason })
  });
