import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import './index.css';
import {
  addTarget,
  fetchState,
  logOperation,
  sendDroneCommand,
  sendMessage,
  shutdownDrone
} from './services/api';
import type {
  Alert,
  CommandCenterState,
  Drone,
  TabKey,
  Target,
  Toast
} from './types';

const latBounds = { min: 37.764, max: 37.79 };
const lngBounds = { min: -122.435, max: -122.403 };
const randomId = () => crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 10);

const severityTone: Record<Alert['severity'], string> = {
  info: 'tone-info',
  warning: 'tone-warning',
  critical: 'tone-critical'
};

const tabLabels: Record<TabKey, string> = {
  map: 'Live Surveillance',
  tracking: 'Tracking Dashboard',
  communications: 'Secure Comms'
};

const initialTargetForm = {
  type: 'vehicle',
  identifier: '',
  description: '',
  threatLevel: 'medium'
};

function App() {
  const [data, setData] = useState<CommandCenterState | null>(null);
  const [loadingState, setLoadingState] = useState<'idle' | 'loading' | 'error'>('loading');
  const [activeTab, setActiveTab] = useState<TabKey>('map');
  const [selectedDroneId, setSelectedDroneId] = useState<string | null>(null);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [shutdownModalDrone, setShutdownModalDrone] = useState<Drone | null>(null);
  const [shutdownReason, setShutdownReason] = useState('');
  const [shutdownLoading, setShutdownLoading] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeFeedId, setActiveFeedId] = useState<string | null>(null);
  const [videoCallActive, setVideoCallActive] = useState(false);
  const [voiceChannelActive, setVoiceChannelActive] = useState(false);
  const [targetForm, setTargetForm] = useState(initialTargetForm);
  const [pendingAction, setPendingAction] = useState<string | null>(null);

  const selectedDrone = useMemo(() => {
    if (!data) return null;
    const fallback = data.drones[0] ?? null;
    return data.drones.find((drone) => drone.id === selectedDroneId) ?? fallback;
  }, [data, selectedDroneId]);

  const selectedTarget = useMemo(() => {
    if (!data || !selectedTargetId) return null;
    return data.targets.find((target) => target.id === selectedTargetId) ?? null;
  }, [data, selectedTargetId]);

  const activeFeed = useMemo(() => {
    if (!data) return null;
    const fallback = data.drones[0] ?? null;
    return data.drones.find((drone) => drone.id === activeFeedId) ?? fallback;
  }, [data, activeFeedId]);

  const pushToast = (message: string, tone: Toast['tone'] = 'info') => {
    const id = randomId();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3200);
  };

  const loadState = async () => {
    try {
      setLoadingState('loading');
      const next = await fetchState();
      setData(next);
      setLoadingState('idle');
      if (!selectedDroneId && next.drones.length) {
        setSelectedDroneId(next.drones[0].id);
      }
      if (!activeFeedId && next.drones.length) {
        setActiveFeedId(next.drones[0].id);
      }
    } catch (error) {
      setLoadingState('error');
      pushToast((error as Error).message, 'error');
    }
  };

  useEffect(() => {
    loadState();
    const timer = setInterval(loadState, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!searchQuery.trim()) return;
    logOperation({
      type: 'search',
      label: `Query: ${searchQuery}`,
      metadata: {}
    }).catch(() => null);
    pushToast(`Search submitted for "${searchQuery}"`, 'info');
    setSearchQuery('');
  };

  const handleIndicatorClick = (alert: Alert) => {
    pushToast(`${alert.title}: ${alert.detail}`, 'info');
    const match = data?.targets.find((target) => alert.detail.includes(target.identifier));
    if (match) {
      setSelectedTargetId(match.id);
    }
  };

  const handleDroneCommand = async (droneId: string, action: string, payload = {}) => {
    setPendingAction(action);
    try {
      await sendDroneCommand(droneId, { action, data: payload });
      pushToast(`${action.replace('_', ' ')} command sent`, 'success');
      await loadState();
    } catch (error) {
      pushToast((error as Error).message, 'error');
    } finally {
      setPendingAction(null);
    }
  };

  const handleShutdown = async () => {
    if (!shutdownModalDrone) return;
    if (!shutdownReason.trim()) {
      pushToast('Provide a shutdown reason', 'error');
      return;
    }

    setShutdownLoading(true);
    try {
      await shutdownDrone(shutdownModalDrone.id, shutdownReason.trim());
      pushToast(`${shutdownModalDrone.name} offline`, 'success');
      setShutdownModalDrone(null);
      setShutdownReason('');
      await loadState();
    } catch (error) {
      pushToast((error as Error).message, 'error');
    } finally {
      setShutdownLoading(false);
    }
  };

  const handleAddTarget = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!targetForm.identifier.trim()) {
      pushToast('Identifier is required', 'error');
      return;
    }
    try {
      await addTarget({
        type: targetForm.type as Target['type'],
        identifier: targetForm.identifier,
        description: targetForm.description,
        threatLevel: targetForm.threatLevel as Target['threatLevel']
      });
      pushToast('Target added to watchlist', 'success');
      setTargetForm(initialTargetForm);
      await loadState();
    } catch (error) {
      pushToast((error as Error).message, 'error');
    }
  };

  const handleMessageSend = async () => {
    if (!messageBody.trim()) return;
    try {
      await sendMessage({
        senderId: selectedDrone?.officerId || 'ofc-01',
        body: messageBody
      });
      pushToast('Message encrypted & dispatched', 'success');
      setMessageBody('');
      await loadState();
    } catch (error) {
      pushToast((error as Error).message, 'error');
    }
  };

  const handleCommsToggle = async (key: 'video' | 'voice') => {
    if (!selectedDrone) return;
    const nextValue = key === 'video' ? !videoCallActive : !voiceChannelActive;
    const label = key === 'video' ? 'Video channel' : 'Voice channel';
    try {
      await logOperation({
        type: 'comms-toggle',
        label: `${label} ${nextValue ? 'enabled' : 'disabled'}`,
        metadata: { droneId: selectedDrone.id }
      });
      if (key === 'video') setVideoCallActive(nextValue);
      else setVoiceChannelActive(nextValue);
      pushToast(`${label} ${nextValue ? 'online' : 'offline'}`, 'info');
    } catch (error) {
      pushToast((error as Error).message, 'error');
    }
  };

  const handleOfficerMessage = async (officerId: string) => {
    const officer = data?.officers.find((o) => o.id === officerId);
    try {
      await sendMessage({
        senderId: officerId,
        body: `Direct ping from command for ${officer?.name ?? 'officer'}`,
        channel: officer?.channel ?? 'alpha',
        priority: 'high'
      });
      pushToast(`Secure ping sent to ${officer?.name}`, 'success');
      await loadState();
    } catch (error) {
      pushToast((error as Error).message, 'error');
    }
  };

  const handleBroadcast = async (label: string, tone: Toast['tone']) => {
    try {
      await logOperation({ type: 'broadcast', label, metadata: { tone } });
      pushToast(label, tone);
    } catch (error) {
      pushToast((error as Error).message, 'error');
    }
  };

  const latLngToPosition = (lat: number, lng: number) => {
    const top = ((latBounds.max - lat) / (latBounds.max - latBounds.min)) * 100;
    const left = ((lng - lngBounds.min) / (lngBounds.max - lngBounds.min)) * 100;
    return { top: `${top}%`, left: `${left}%` };
  };

  const renderMap = () => (
    <div className="map-shell">
      <div className="map-overlay" />
      {data?.drones.map((drone) => (
        <button
          key={drone.id}
          className={`map-drone status-${drone.status} ${selectedDrone?.id === drone.id ? 'selected' : ''}`}
          style={latLngToPosition(drone.location.lat, drone.location.lng)}
          onClick={() => setSelectedDroneId(drone.id)}
        >
          <span className="ping" />
          <span className="name">{drone.name}</span>
        </button>
      ))}
      {data?.targets.map((target) => (
        <button
          key={target.id}
          className={`map-target ${target.threatLevel}`}
          style={latLngToPosition(target.location.lat, target.location.lng)}
          onClick={() => {
            setSelectedTargetId(target.id);
            pushToast(`${target.identifier} pinged`, 'info');
          }}
        >
          {target.type === 'vehicle' ? '🚗' : '👤'}
        </button>
      ))}
    </div>
  );

  const renderTracking = () => (
    <div className="tracking-shell">
      <form className="tracking-form" onSubmit={handleAddTarget}>
        <h3>Add Target</h3>
        <div className="form-grid">
          <label>
            Type
            <select
              value={targetForm.type}
              onChange={(event) => setTargetForm((prev) => ({ ...prev, type: event.target.value }))}
            >
              <option value="vehicle">Vehicle</option>
              <option value="person">Person</option>
            </select>
          </label>
          <label>
            Identifier
            <input
              value={targetForm.identifier}
              onChange={(event) =>
                setTargetForm((prev) => ({ ...prev, identifier: event.target.value }))
              }
              placeholder="Plate / alias"
            />
          </label>
          <label>
            Threat Level
            <select
              value={targetForm.threatLevel}
              onChange={(event) =>
                setTargetForm((prev) => ({ ...prev, threatLevel: event.target.value }))
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>
        <label>
          Description
          <textarea
            rows={2}
            value={targetForm.description}
            onChange={(event) =>
              setTargetForm((prev) => ({ ...prev, description: event.target.value }))
            }
            placeholder="Notes for tactical team"
          />
        </label>
        <button className="primary" type="submit">
          Add to Watchlist
        </button>
      </form>
      <div className="tracking-list">
        {data?.targets.map((target) => (
          <div
            key={target.id}
            className={`tracking-card ${selectedTargetId === target.id ? 'active' : ''}`}
            onClick={() => setSelectedTargetId(target.id)}
          >
            <div className="card-head">
              <span className={`badge threat-${target.threatLevel}`}>{target.threatLevel}</span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedDroneId(target.assignedDroneId ?? data?.drones[0]?.id ?? null);
                  setActiveTab('map');
                  pushToast(`${target.identifier} highlighted on map`, 'info');
                }}
              >
                View on Map
              </button>
            </div>
            <h4>{target.identifier}</h4>
            <p>{target.description}</p>
            <div className="card-footer">
              <span>Last seen {target.lastSeen}</span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  pushToast(`Details sent for ${target.identifier}`, 'success');
                }}
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderComms = () => (
    <div className="comms-shell">
      <div className="comms-panel">
        <div className="toggle-row">
          <button type="button" className={videoCallActive ? 'active' : ''} onClick={() => handleCommsToggle('video')}>
            {videoCallActive ? 'End Video Call' : 'Start Video Call'}
          </button>
          <button type="button" className={voiceChannelActive ? 'active' : ''} onClick={() => handleCommsToggle('voice')}>
            {voiceChannelActive ? 'Mute Voice Channel' : 'Open Voice Channel'}
          </button>
          <button type="button" onClick={() => pushToast('Mic hot, capturing input', 'info')}>
            🎙️ Voice Input
          </button>
        </div>
        <div className="message-feed">
          {data?.messages.slice(-6).map((msg) => (
            <article key={msg.id} className={`message ${msg.priority}`}>
              <header>
                <strong>{msg.senderName}</strong>
                <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
              </header>
              <p>{msg.body}</p>
            </article>
          ))}
        </div>
        <div className="message-compose">
          <input
            value={messageBody}
            onChange={(event) => setMessageBody(event.target.value)}
            placeholder="Encrypted channel message"
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                handleMessageSend();
              }
            }}
          />
          <button type="button" onClick={handleMessageSend}>
            Send Secure Message
          </button>
        </div>
      </div>
      <div className="comms-actions">
        <h3>Officer Channels</h3>
        {data?.officers.map((officer) => (
          <button key={officer.id} type="button" onClick={() => handleOfficerMessage(officer.id)}>
            Message {officer.name.split(' ')[0]}
          </button>
        ))}
        <h3>Broadcast</h3>
        <button type="button" onClick={() => handleBroadcast('Emergency broadcast sent', 'error')}>
          Broadcast Emergency
        </button>
        <button type="button" onClick={() => handleBroadcast('Group channel open', 'info')}>
          Open Group Channel
        </button>
      </div>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'map':
        return renderMap();
      case 'tracking':
        return renderTracking();
      case 'communications':
        return renderComms();
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Drone Security Command</p>
          <h1>{tabLabels[activeTab]}</h1>
        </div>
        <form className="search" onSubmit={handleSearch}>
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search vehicles, people, officers"
          />
          <button type="submit">Enter</button>
        </form>
        <div className="header-actions">
          <button type="button" onClick={() => setFiltersOpen((prev) => !prev)}>
            Filters
          </button>
          <button
            type="button"
            onClick={() => {
              loadState();
              pushToast('Live data refreshed', 'success');
            }}
          >
            Sync Fleet
          </button>
          <button type="button" onClick={() => handleBroadcast('Emergency beacon armed', 'warning')}>
            Alert
          </button>
        </div>
      </header>

      <nav className="tab-nav">
        {Object.entries(tabLabels).map(([key, label]) => (
          <button
            key={key}
            className={activeTab === key ? 'active' : ''}
            onClick={() => setActiveTab(key as TabKey)}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="layout">
        <aside className="left-panel">
          <h2>Active Drones</h2>
          <div className="drone-list">
            {data?.drones.map((drone) => (
              <article
                key={drone.id}
                className={`drone-card ${selectedDrone?.id === drone.id ? 'selected' : ''}`}
                onClick={() => setSelectedDroneId(drone.id)}
              >
                <div>
                  <h3>{drone.name}</h3>
                  <p>{drone.lastCommand}</p>
                </div>
                <div className="metrics">
                  <span>{drone.battery}%</span>
                  <span>{drone.altitude}m</span>
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setShutdownModalDrone(drone);
                  }}
                >
                  Emergency Shutdown
                </button>
              </article>
            )) || <p>No drones online</p>}
          </div>

          <h2>Live Feeds</h2>
          <div className="feed-grid">
            {data?.drones.map((drone) => (
              <button
                key={drone.id}
                className={activeFeed?.id === drone.id ? 'active' : ''}
                onClick={() => setActiveFeedId(drone.id)}
              >
                {drone.name}
              </button>
            ))}
          </div>
          {activeFeed && (
            <video key={activeFeed.id} src={activeFeed.videoFeed} className="feed-video" autoPlay loop muted />
          )}
        </aside>

        <section className="main-panel">
          {loadingState === 'loading' && <div className="ghost">Syncing drones...</div>}
          {renderActiveTab()}
          <div className="alerts">
            {data?.alerts.map((alert) => (
              <button
                key={alert.id}
                className={`alert ${severityTone[alert.severity]}`}
                onClick={() => handleIndicatorClick(alert)}
              >
                <strong>{alert.title}</strong>
                <span>{alert.detail}</span>
              </button>
            ))}
          </div>
        </section>

        <aside className="right-panel">
          {selectedDrone ? (
            <div className="drone-detail">
              <header>
                <div>
                  <p>Status • {selectedDrone.status}</p>
                  <h2>{selectedDrone.name}</h2>
                </div>
                <span>{selectedDrone.tracking ? 'Tracking' : 'Idle'}</span>
              </header>
              <div className="detail-grid">
                <span>Battery {selectedDrone.battery}%</span>
                <span>Altitude {selectedDrone.altitude}m</span>
                <span>Officer {data?.officers.find((o) => o.id === selectedDrone.officerId)?.name}</span>
              </div>
              <div className="action-grid">
                <button
                  type="button"
                  disabled={pendingAction === 'navigate'}
                  onClick={() => {
                    const randomLat = latBounds.min + Math.random() * (latBounds.max - latBounds.min);
                    const randomLng = lngBounds.min + Math.random() * (lngBounds.max - lngBounds.min);
                    handleDroneCommand(selectedDrone.id, 'navigate', { lat: randomLat, lng: randomLng });
                  }}
                >
                  Navigate to Location
                </button>
                <button
                  type="button"
                  disabled={pendingAction === 'start_tracking'}
                  onClick={() => handleDroneCommand(selectedDrone.id, 'start_tracking')}
                >
                  Start Tracking
                </button>
                <button
                  type="button"
                  disabled={pendingAction === 'return_base'}
                  onClick={() => handleDroneCommand(selectedDrone.id, 'return_base')}
                >
                  Return to Base
                </button>
                <button
                  type="button"
                  disabled={pendingAction === 'record'}
                  onClick={() =>
                    handleDroneCommand(
                      selectedDrone.id,
                      selectedDrone.recording ? 'stop_record' : 'record'
                    )
                  }
                >
                  {selectedDrone.recording ? 'Stop Recording' : 'Record'}
                </button>
                <button
                  type="button"
                  disabled={pendingAction === 'snapshot'}
                  onClick={() => handleDroneCommand(selectedDrone.id, 'snapshot')}
                >
                  Snapshot
                </button>
                <button
                  type="button"
                  onClick={() =>
                    logOperation({
                      type: 'settings',
                      label: `Settings opened for ${selectedDrone.name}`,
                      metadata: { droneId: selectedDrone.id }
                    }).then(() => pushToast('Settings panel logged', 'info'))
                  }
                >
                  Settings
                </button>
                <button type="button" className="danger" onClick={() => setShutdownModalDrone(selectedDrone)}>
                  Emergency Shutdown
                </button>
              </div>
              <p className="last-command">{selectedDrone.lastCommand}</p>
            </div>
          ) : (
            <p>Select a drone to see details</p>
          )}
          {selectedTarget && (
            <div className="target-focus">
              <h3>Target Focus</h3>
              <p>{selectedTarget.identifier}</p>
              <span>{selectedTarget.description}</span>
            </div>
          )}
          <div className="operations">
            <h3>Activity Log</h3>
            {data?.operationLog.slice(0, 6).map((entry) => (
              <article key={entry.id}>
                <strong>{entry.label}</strong>
                <span>{new Date(entry.timestamp).toLocaleTimeString()}</span>
              </article>
            ))}
          </div>
        </aside>
      </main>

      {filtersOpen && (
        <section className="filters-panel">
          <h3>Filters</h3>
          <label>
            <input type="checkbox" defaultChecked /> High Threat
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Vehicles
          </label>
          <label>
            <input type="checkbox" defaultChecked /> People
          </label>
          <button type="button" onClick={() => setFiltersOpen(false)}>
            Close
          </button>
        </section>
      )}

      {shutdownModalDrone && (
        <div className="modal">
          <div className="modal-panel">
            <h2>Emergency Shutdown</h2>
            <p>Provide justification for taking {shutdownModalDrone.name} offline.</p>
            <textarea
              rows={3}
              value={shutdownReason}
              onChange={(event) => setShutdownReason(event.target.value)}
              placeholder="Reason for shutdown"
            />
            <div className="modal-actions">
              <button type="button" onClick={() => setShutdownModalDrone(null)} disabled={shutdownLoading}>
                Cancel
              </button>
              <button type="button" className="danger" onClick={handleShutdown} disabled={shutdownLoading}>
                {shutdownLoading ? 'Shutting down...' : 'Confirm Shutdown'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="toast-stack">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.tone}`}>
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
