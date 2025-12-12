import { useState } from "react";
import { 
  Shield, Radio, AlertTriangle, Users, Car, Plane, 
  Lock, Send, MessageSquare, MapPin, Eye, Signal,
  Zap, Activity, Clock, Navigation,
  Video, Mic, Volume2, Bell, Settings, Search, Filter, Power, Loader2, AlertOctagon, X, 
  PhoneCall, MonitorPlay, CheckCircle2, XCircle
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { initiateEmergencyShutdown, type ShutdownRequest } from "../api/droneApi";

interface Drone {
  id: string;
  name: string;
  status: "active" | "standby" | "offline" | "shutting_down";
  battery: number;
  altitude: number;
  position: { lat: number; lng: number };
  assignedOfficer: string;
}

interface TrackedEntity {
  id: string;
  type: "vehicle" | "person";
  description: string;
  lastSeen: string;
  threat: "low" | "medium" | "high";
  location: string;
  droneId: string;
}

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  encrypted: boolean;
}

interface ShutdownModalState {
  isOpen: boolean;
  droneId: string | null;
  droneName: string | null;
}

export function DroneSecurityDashboard() {
  const [activeTab, setActiveTab] = useState<"map" | "tracking" | "comms">("map");
  const [selectedDrone, setSelectedDrone] = useState<string | null>("DR-001");
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRecording, setIsRecording] = useState<{ [key: string]: boolean }>({});
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [isVoiceChannelActive, setIsVoiceChannelActive] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  
  // Shutdown feature state
  const [shutdownModal, setShutdownModal] = useState<ShutdownModalState>({
    isOpen: false,
    droneId: null,
    droneName: null
  });
  const [shutdownReason, setShutdownReason] = useState("");
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [shutdownSuccess, setShutdownSuccess] = useState<string | null>(null);
  const [shutdownError, setShutdownError] = useState<string | null>(null);
  
  // Use state for drones so we can update them
  const [drones, setDrones] = useState<Drone[]>([
    { id: "DR-001", name: "Alpha", status: "active", battery: 87, altitude: 150, position: { lat: 24.7136, lng: 46.6753 }, assignedOfficer: "Officer Rahman" },
    { id: "DR-002", name: "Bravo", status: "active", battery: 92, altitude: 200, position: { lat: 24.7156, lng: 46.6773 }, assignedOfficer: "Officer Hassan" },
    { id: "DR-003", name: "Charlie", status: "standby", battery: 100, altitude: 0, position: { lat: 24.7116, lng: 46.6733 }, assignedOfficer: "Officer Nadia" },
    { id: "DR-004", name: "Delta", status: "active", battery: 65, altitude: 180, position: { lat: 24.7146, lng: 46.6763 }, assignedOfficer: "Officer Khalid" },
  ]);

  const [trackedEntities, setTrackedEntities] = useState<TrackedEntity[]>([
    { id: "T-001", type: "vehicle", description: "Black SUV - Plate: ABC 1234", lastSeen: "2 min ago", threat: "medium", location: "King Fahd Rd", droneId: "DR-001" },
    { id: "T-002", type: "person", description: "Male, red jacket, backpack", lastSeen: "5 min ago", threat: "low", location: "Central Square", droneId: "DR-002" },
    { id: "T-003", type: "vehicle", description: "White Van - Plate: XYZ 5678", lastSeen: "1 min ago", threat: "high", location: "Industrial Area", droneId: "DR-001" },
    { id: "T-004", type: "person", description: "Female, blue coat", lastSeen: "8 min ago", threat: "low", location: "Shopping District", droneId: "DR-004" },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    { id: "M-001", sender: "Officer Rahman", content: "Target vehicle heading north on King Fahd", timestamp: "14:32", encrypted: true },
    { id: "M-002", sender: "Officer Hassan", content: "Drone Bravo repositioned to sector 3", timestamp: "14:30", encrypted: true },
    { id: "M-003", sender: "Command", content: "All units: Maintain visual on white van", timestamp: "14:28", encrypted: true },
  ]);

  const activeDrone = drones.find(d => d.id === selectedDrone);

  // Show notification
  const showNotification = (type: 'success' | 'error' | 'info', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle drone navigation
  const handleNavigateToLocation = () => {
    showNotification('success', `Navigation coordinates sent to Drone ${activeDrone?.name}`);
  };

  // Handle start tracking
  const handleStartTracking = () => {
    if (activeDrone) {
      showNotification('info', `Drone ${activeDrone.name} initiated tracking mode`);
    }
  };

  // Handle return to base
  const handleReturnToBase = () => {
    if (activeDrone) {
      showNotification('info', `Drone ${activeDrone.name} returning to base station`);
      setDrones(prev => prev.map(d => 
        d.id === activeDrone.id ? { ...d, status: "standby" as const } : d
      ));
    }
  };

  // Toggle recording
  const toggleRecording = (droneId: string) => {
    setIsRecording(prev => ({ ...prev, [droneId]: !prev[droneId] }));
    showNotification(
      isRecording[droneId] ? 'info' : 'success',
      isRecording[droneId] ? 'Recording stopped' : 'Recording started'
    );
  };

  // Send message
  const handleSendMessage = () => {
    if (messageInput.trim()) {
      const newMessage: Message = {
        id: `M-${Date.now()}`,
        sender: "Command Center",
        content: messageInput,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        encrypted: true
      };
      setMessages(prev => [newMessage, ...prev]);
      setMessageInput("");
      showNotification('success', 'Encrypted message sent to all units');
    }
  };

  // Start video call
  const handleVideoCall = () => {
    setIsVideoCallActive(!isVideoCallActive);
    showNotification(
      isVideoCallActive ? 'info' : 'success',
      isVideoCallActive ? 'Video call ended' : 'Video call started with all officers'
    );
  };

  // Toggle voice channel
  const handleVoiceChannel = () => {
    setIsVoiceChannelActive(!isVoiceChannelActive);
    showNotification(
      isVoiceChannelActive ? 'info' : 'success',
      isVoiceChannelActive ? 'Voice channel closed' : 'Voice channel opened'
    );
  };

  // View entity on map
  const handleViewOnMap = (entity: TrackedEntity) => {
    setActiveTab("map");
    const drone = drones.find(d => d.id === entity.droneId);
    if (drone) {
      setSelectedDrone(drone.id);
      showNotification('info', `Showing ${entity.description} on map`);
    }
  };

  // View entity details
  const handleViewDetails = (entity: TrackedEntity) => {
    showNotification('info', `Opening detailed view for ${entity.description}`);
  };

  // Add new target
  const handleAddTarget = () => {
    const newTarget: TrackedEntity = {
      id: `T-${Date.now()}`,
      type: Math.random() > 0.5 ? "vehicle" : "person",
      description: "New Target - Under Investigation",
      lastSeen: "Just now",
      threat: "low",
      location: "Unknown",
      droneId: "DR-001"
    };
    setTrackedEntities(prev => [newTarget, ...prev]);
    showNotification('success', 'New target added to tracking system');
  };

  // Broadcast emergency
  const handleBroadcastEmergency = () => {
    showNotification('success', 'Emergency broadcast sent to all units');
  };

  // Open group channel
  const handleOpenGroupChannel = () => {
    showNotification('success', 'Group communication channel opened');
  };

  // Message officer
  const handleMessageOfficer = (officerName: string) => {
    showNotification('info', `Opening direct message with ${officerName}`);
  };

  // Open shutdown modal
  const openShutdownModal = (droneId: string, droneName: string) => {
    setShutdownModal({ isOpen: true, droneId, droneName });
    setShutdownReason("");
    setShutdownError(null);
  };

  // Close shutdown modal
  const closeShutdownModal = () => {
    if (!isShuttingDown) {
      setShutdownModal({ isOpen: false, droneId: null, droneName: null });
      setShutdownReason("");
      setShutdownError(null);
    }
  };

  // Handle emergency shutdown
  const handleEmergencyShutdown = async () => {
    if (!shutdownModal.droneId || !shutdownReason.trim()) {
      setShutdownError("Please provide a reason for shutdown");
      return;
    }

    setIsShuttingDown(true);
    setShutdownError(null);

    // Update drone status to "shutting_down"
    setDrones(prev => prev.map(d => 
      d.id === shutdownModal.droneId ? { ...d, status: "shutting_down" as const } : d
    ));

    try {
      const request: ShutdownRequest = {
        droneId: shutdownModal.droneId,
        reason: shutdownReason,
        initiatedBy: "Command Center",
        timestamp: new Date().toISOString()
      };

      // Call backend API
      const response = await initiateEmergencyShutdown(request);

      if (response.success) {
        // Update drone status to offline
        setDrones(prev => prev.map(d => 
          d.id === shutdownModal.droneId ? { ...d, status: "offline" as const, altitude: 0 } : d
        ));

        setShutdownSuccess(`Drone ${shutdownModal.droneName} shutdown successfully`);
        
        // Close modal after 2 seconds
        setTimeout(() => {
          closeShutdownModal();
          setShutdownSuccess(null);
        }, 2000);
      }
    } catch (error) {
      setShutdownError(error instanceof Error ? error.message : "Failed to shutdown drone");
      
      // Revert drone status if failed
      setDrones(prev => prev.map(d => 
        d.id === shutdownModal.droneId ? { ...d, status: "active" as const } : d
      ));
    } finally {
      setIsShuttingDown(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white relative">
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-top-4">
          <div className={`px-6 py-4 rounded-xl border backdrop-blur-xl flex items-center gap-3 shadow-2xl ${
            notification.type === 'success' ? 'bg-green-500/20 border-green-500/50' :
            notification.type === 'error' ? 'bg-red-500/20 border-red-500/50' :
            'bg-blue-500/20 border-blue-500/50'
          }`}>
            {notification.type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-400" />}
            {notification.type === 'error' && <XCircle className="w-5 h-5 text-red-400" />}
            {notification.type === 'info' && <Signal className="w-5 h-5 text-blue-400" />}
            <span className="text-white text-sm">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-xl">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white">Drone Security Command</h1>
                <p className="text-neutral-400 text-xs">Real-time Surveillance & Communication System</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-neutral-800/50 border border-neutral-700 rounded-lg">
              <Signal className="w-4 h-4 text-green-500" />
              <span className="text-sm text-neutral-300">All Systems Online</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg cursor-pointer hover:bg-red-500/20 transition-colors">
              <Bell className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-500">3 Active Alerts</span>
            </div>
            <button 
              onClick={() => showNotification('info', 'Settings panel opened')}
              className="w-10 h-10 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <Settings className="w-5 h-5 text-neutral-300" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 flex gap-1">
          <button
            onClick={() => setActiveTab("map")}
            className={`px-6 py-3 rounded-t-lg transition-colors ${
              activeTab === "map"
                ? "bg-neutral-950 text-white border-t border-l border-r border-neutral-800"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
            }`}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Live Map</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("tracking")}
            className={`px-6 py-3 rounded-t-lg transition-colors ${
              activeTab === "tracking"
                ? "bg-neutral-950 text-white border-t border-l border-r border-neutral-800"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
            }`}
          >
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span className="text-sm">Tracking</span>
              <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full text-xs">{trackedEntities.length}</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("comms")}
            className={`px-6 py-3 rounded-t-lg transition-colors ${
              activeTab === "comms"
                ? "bg-neutral-950 text-white border-t border-l border-r border-neutral-800"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
            }`}
          >
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4" />
              <span className="text-sm">Secure Comms</span>
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full text-xs">Live</span>
            </div>
          </button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-140px)]">
        {/* Left Sidebar - Drone List */}
        <div className="w-80 border-r border-neutral-800 bg-neutral-900/30 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white">Active Drones</h3>
              <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">
                {drones.filter(d => d.status === "active").length} / {drones.length}
              </span>
            </div>

            <div className="space-y-2">
              {drones.map((drone) => (
                <div
                  key={drone.id}
                  className={`w-full p-4 rounded-xl border transition-all ${
                    selectedDrone === drone.id
                      ? "bg-blue-500/10 border-blue-500/50"
                      : "bg-neutral-800/50 border-neutral-700"
                  }`}
                >
                  <button
                    onClick={() => {
                      setSelectedDrone(drone.id);
                      showNotification('info', `Selected Drone ${drone.name}`);
                    }}
                    className="w-full text-left"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Plane className={`w-5 h-5 ${
                          drone.status === "active" ? "text-green-500" :
                          drone.status === "standby" ? "text-yellow-500" :
                          drone.status === "shutting_down" ? "text-orange-500 animate-pulse" :
                          "text-red-500"
                        }`} />
                        <div>
                          <div className="text-white">{drone.name}</div>
                          <div className="text-neutral-400 text-xs">{drone.id}</div>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        drone.status === "active" ? "bg-green-500/20 text-green-400" :
                        drone.status === "standby" ? "bg-yellow-500/20 text-yellow-400" :
                        drone.status === "shutting_down" ? "bg-orange-500/20 text-orange-400" :
                        "bg-red-500/20 text-red-400"
                      }`}>
                        {drone.status === "shutting_down" ? "shutting down" : drone.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-400">Battery</span>
                        <span className={`${drone.battery < 30 ? "text-red-400" : "text-green-400"}`}>
                          {drone.battery}%
                        </span>
                      </div>
                      <div className="w-full h-1 bg-neutral-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            drone.battery < 30 ? "bg-red-500" : "bg-green-500"
                          }`}
                          style={{ width: `${drone.battery}%` }}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between text-xs pt-2">
                        <span className="text-neutral-400">Altitude</span>
                        <span className="text-white">{drone.altitude}m</span>
                      </div>
                      
                      <div className="pt-2 border-t border-neutral-700">
                        <div className="flex items-center gap-1 text-xs text-neutral-400">
                          <Users className="w-3 h-3" />
                          <span>{drone.assignedOfficer}</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Emergency Shutdown Button */}
                  {(drone.status === "active" || drone.status === "standby") && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openShutdownModal(drone.id, drone.name);
                      }}
                      className="w-full mt-3 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <AlertOctagon className="w-3 h-3" />
                      <span>Emergency Shutdown</span>
                    </button>
                  )}

                  {drone.status === "shutting_down" && (
                    <div className="w-full mt-3 px-3 py-2 bg-orange-500/10 border border-orange-500/30 rounded-lg text-xs flex items-center justify-center gap-2">
                      <Loader2 className="w-3 h-3 text-orange-400 animate-spin" />
                      <span className="text-orange-400">Shutting Down...</span>
                    </div>
                  )}

                  {drone.status === "offline" && (
                    <div className="w-full mt-3 px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-xs flex items-center justify-center gap-2">
                      <Power className="w-3 h-3 text-neutral-500" />
                      <span className="text-neutral-500">Offline</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-6 p-4 bg-neutral-800/50 border border-neutral-700 rounded-xl">
              <h4 className="text-white text-sm mb-3">System Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Flight Time Today</span>
                  <span className="text-white">12h 34m</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Coverage Area</span>
                  <span className="text-white">24.5 km²</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Active Tracking</span>
                  <span className="text-blue-400">{trackedEntities.length} targets</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Map View */}
        <div className="flex-1 overflow-hidden">
          {activeTab === "map" && (
            <div className="relative h-full">
              <div className="absolute inset-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1620662892011-f5c2d523fae2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjBjaXR5JTIwbmlnaHR8ZW58MXx8fHwxNzYzOTI5MjA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Map"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/40 to-neutral-950/60" />
                
                <div className="absolute inset-0" style={{
                  backgroundImage: `
                    linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '50px 50px'
                }} />

                {drones.map((drone, idx) => (
                  <div
                    key={drone.id}
                    className="absolute cursor-pointer"
                    style={{ 
                      left: `${20 + idx * 20}%`, 
                      top: `${30 + idx * 15}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => {
                      setSelectedDrone(drone.id);
                      showNotification('info', `Selected Drone ${drone.name}`);
                    }}
                  >
                    <div className="relative group">
                      {drone.status === "active" && (
                        <div className="absolute inset-0 -m-4 bg-blue-500 rounded-full opacity-20 animate-ping" />
                      )}
                      
                      <div className={`relative w-12 h-12 ${
                        drone.status === "active" ? "bg-blue-500/20 border-blue-500" :
                        drone.status === "shutting_down" ? "bg-orange-500/20 border-orange-500" :
                        drone.status === "offline" ? "bg-red-500/20 border-red-500" :
                        "bg-yellow-500/20 border-yellow-500"
                      } border-2 rounded-full flex items-center justify-center backdrop-blur-sm`}>
                        <Plane className={`w-6 h-6 ${
                          drone.status === "active" ? "text-blue-400" :
                          drone.status === "shutting_down" ? "text-orange-400 animate-pulse" :
                          drone.status === "offline" ? "text-red-400" :
                          "text-yellow-400"
                        }`} />
                      </div>

                      <div className="absolute top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        <div className="bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-lg px-3 py-2">
                          <div className="text-white text-sm mb-1">{drone.name}</div>
                          <div className="text-neutral-400 text-xs">{drone.assignedOfficer}</div>
                          <div className="text-neutral-400 text-xs">Alt: {drone.altitude}m</div>
                          <div className={`text-xs mt-1 ${
                            drone.status === "active" ? "text-green-400" :
                            drone.status === "shutting_down" ? "text-orange-400" :
                            drone.status === "offline" ? "text-red-400" :
                            "text-yellow-400"
                          }`}>
                            Status: {drone.status}
                          </div>
                        </div>
                      </div>

                      {drone.status === "active" && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-blue-500/30 rounded-full animate-pulse" />
                      )}
                    </div>
                  </div>
                ))}

                <div className="absolute left-[35%] top-[45%]">
                  <div className="relative group cursor-pointer" onClick={() => showNotification('info', 'High threat vehicle detected')}>
                    <div className="w-8 h-8 bg-red-500/20 border-2 border-red-500 rounded-lg flex items-center justify-center animate-pulse">
                      <Car className="w-4 h-4 text-red-400" />
                    </div>
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      <div className="bg-neutral-900/95 backdrop-blur-xl border border-red-500/50 rounded-lg px-3 py-2">
                        <div className="text-white text-sm">High Threat Vehicle</div>
                        <div className="text-red-400 text-xs">White Van - XYZ 5678</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute left-[55%] top-[35%]">
                  <div className="w-6 h-6 bg-yellow-500/20 border-2 border-yellow-500 rounded-full flex items-center justify-center animate-pulse cursor-pointer" onClick={() => showNotification('info', 'Person of interest detected')}>
                    <Users className="w-3 h-3 text-yellow-400" />
                  </div>
                </div>
              </div>

              <div className="absolute top-6 left-6 right-6 flex items-start justify-between pointer-events-none">
                <div className="pointer-events-auto space-y-3">
                  <div className="bg-neutral-900/90 backdrop-blur-xl border border-neutral-700 rounded-xl px-4 py-3 flex items-center gap-3 w-96">
                    <Search className="w-5 h-5 text-neutral-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && searchQuery.trim()) {
                          showNotification('info', `Searching for: ${searchQuery}`);
                        }
                      }}
                      placeholder="Search location, vehicle plate, or person..."
                      className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none text-sm"
                    />
                    <button 
                      onClick={() => showNotification('info', 'Filter panel opened')}
                      className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                    >
                      <Filter className="w-4 h-4 text-neutral-400" />
                    </button>
                  </div>

                  <div className="bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-xl p-4 max-w-sm cursor-pointer hover:bg-red-500/15 transition-colors" onClick={() => showNotification('info', 'Alert details opened')}>
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-red-500 mb-1">High Threat Alert</div>
                        <p className="text-neutral-300 text-sm">White van moving at high speed in restricted area. Drone Alpha in pursuit.</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Clock className="w-3 h-3 text-neutral-400" />
                          <span className="text-neutral-400 text-xs">2 minutes ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pointer-events-auto bg-neutral-900/90 backdrop-blur-xl border border-neutral-700 rounded-xl p-4">
                  <h4 className="text-white text-sm mb-3">Legend</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-blue-500/20 border border-blue-500 rounded-full" />
                      <span className="text-neutral-300 text-xs">Active Drone</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-yellow-500/20 border border-yellow-500 rounded-full" />
                      <span className="text-neutral-300 text-xs">Standby Drone</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-500/20 border border-red-500 rounded-lg" />
                      <span className="text-neutral-300 text-xs">High Threat</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between pointer-events-none">
                <div className="pointer-events-auto flex gap-3">
                  {drones.filter(d => d.status === "active").slice(0, 3).map((drone) => (
                    <div 
                      key={drone.id} 
                      className="bg-neutral-900/90 backdrop-blur-xl border border-neutral-700 rounded-xl overflow-hidden w-48 cursor-pointer hover:border-blue-500/50 transition-colors"
                      onClick={() => {
                        setSelectedDrone(drone.id);
                        showNotification('info', `Viewing feed from Drone ${drone.name}`);
                      }}
                    >
                      <div className="relative h-32">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1648677486536-413a9235ccb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMGNhbWVyYSUyMHZpZXd8ZW58MXx8fHwxNzYzOTI5MjA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Drone feed"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-red-500/80 backdrop-blur-sm rounded">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          <span className="text-white text-xs">LIVE</span>
                        </div>
                      </div>
                      <div className="p-2">
                        <div className="text-white text-xs">{drone.name}</div>
                        <div className="text-neutral-400 text-xs">{drone.altitude}m altitude</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pointer-events-auto flex gap-2">
                  <button 
                    onClick={() => showNotification('info', 'Navigation mode activated')}
                    className="w-10 h-10 bg-neutral-900/90 backdrop-blur-xl border border-neutral-700 rounded-lg flex items-center justify-center hover:bg-neutral-800 transition-colors"
                  >
                    <Navigation className="w-5 h-5 text-neutral-300" />
                  </button>
                  <button 
                    onClick={() => showNotification('info', 'Activity monitor opened')}
                    className="w-10 h-10 bg-neutral-900/90 backdrop-blur-xl border border-neutral-700 rounded-lg flex items-center justify-center hover:bg-neutral-800 transition-colors"
                  >
                    <Activity className="w-5 h-5 text-neutral-300" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "tracking" && (
            <div className="p-6 h-full overflow-y-auto">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-white mb-1">Tracked Entities</h2>
                  <p className="text-neutral-400 text-sm">Real-time monitoring of vehicles and individuals</p>
                </div>
                <button 
                  onClick={handleAddTarget}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">Add Target</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {trackedEntities.map((entity) => (
                  <div key={entity.id} className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-5 hover:border-neutral-700 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          entity.threat === "high" ? "bg-red-500/20 text-red-400" :
                          entity.threat === "medium" ? "bg-yellow-500/20 text-yellow-400" :
                          "bg-green-500/20 text-green-400"
                        }`}>
                          {entity.type === "vehicle" ? <Car className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                        </div>
                        <div>
                          <div className="text-white">{entity.description}</div>
                          <div className="text-neutral-400 text-xs mt-1">{entity.id}</div>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        entity.threat === "high" ? "bg-red-500/20 text-red-400 border border-red-500/30" :
                        entity.threat === "medium" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" :
                        "bg-green-500/20 text-green-400 border border-green-500/30"
                      }`}>
                        {entity.threat} threat
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Location</span>
                        <span className="text-white">{entity.location}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Last Seen</span>
                        <span className="text-blue-400">{entity.lastSeen}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-400">Tracked By</span>
                        <span className="text-neutral-300">{entity.droneId}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-neutral-800 flex gap-2">
                      <button 
                        onClick={() => handleViewOnMap(entity)}
                        className="flex-1 px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm transition-colors"
                      >
                        View on Map
                      </button>
                      <button 
                        onClick={() => handleViewDetails(entity)}
                        className="flex-1 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 rounded-lg text-sm transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "comms" && (
            <div className="flex h-full">
              <div className="flex-1 flex flex-col">
                <div className="p-6 border-b border-neutral-800">
                  <h2 className="text-white mb-1">Secure Communications</h2>
                  <p className="text-neutral-400 text-sm flex items-center gap-2">
                    <Lock className="w-3 h-3 text-green-500" />
                    End-to-end encrypted • AES-256
                  </p>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4 hover:border-neutral-700 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                            <span className="text-white text-xs">{msg.sender.split(" ")[1]?.[0] || msg.sender[0]}</span>
                          </div>
                          <div>
                            <div className="text-white text-sm">{msg.sender}</div>
                            <div className="text-neutral-500 text-xs">{msg.timestamp}</div>
                          </div>
                        </div>
                        {msg.encrypted && (
                          <div className="flex items-center gap-1 px-2 py-1 bg-green-500/10 border border-green-500/30 rounded">
                            <Lock className="w-3 h-3 text-green-500" />
                            <span className="text-green-500 text-xs">Encrypted</span>
                          </div>
                        )}
                      </div>
                      <p className="text-neutral-300 text-sm">{msg.content}</p>
                    </div>
                  ))}
                </div>

                <div className="p-6 border-t border-neutral-800">
                  <div className="flex gap-3">
                    <div className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 flex items-center gap-3">
                      <Lock className="w-5 h-5 text-green-500" />
                      <input
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && messageInput.trim()) {
                            handleSendMessage();
                          }
                        }}
                        placeholder="Type encrypted message..."
                        className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none"
                      />
                      <button 
                        onClick={() => showNotification('info', 'Voice input activated')}
                        className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                      >
                        <Mic className="w-5 h-5 text-neutral-400" />
                      </button>
                    </div>
                    <button 
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim()}
                      className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                      <span>Send</span>
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <button 
                      onClick={handleVideoCall}
                      className={`flex items-center gap-2 text-sm transition-colors ${
                        isVideoCallActive ? 'text-blue-400' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      <span>{isVideoCallActive ? 'End Video Call' : 'Start Video Call'}</span>
                    </button>
                    <button 
                      onClick={handleVoiceChannel}
                      className={`flex items-center gap-2 text-sm transition-colors ${
                        isVoiceChannelActive ? 'text-green-400' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isVoiceChannelActive ? 'Close Voice Channel' : 'Voice Channel'}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="w-80 border-l border-neutral-800 bg-neutral-900/30 p-6 overflow-y-auto">
                <h3 className="text-white mb-4">Active Officers</h3>
                <div className="space-y-3">
                  {drones.map((drone) => (
                    <div key={drone.id} className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4 hover:border-neutral-700 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                            <span className="text-white text-sm">{drone.assignedOfficer.split(" ")[1]?.[0] || drone.assignedOfficer[0]}</span>
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${
                            drone.status === "active" ? "bg-green-500" : "bg-yellow-500"
                          } border-2 border-neutral-900 rounded-full`} />
                        </div>
                        <div className="flex-1">
                          <div className="text-white text-sm">{drone.assignedOfficer}</div>
                          <div className="text-neutral-400 text-xs mt-1">Operating {drone.name}</div>
                          <div className="flex items-center gap-1 mt-2">
                            <Signal className={`w-3 h-3 ${
                              drone.status === "active" ? "text-green-500" : "text-yellow-500"
                            }`} />
                            <span className={`text-xs ${
                              drone.status === "active" ? "text-green-500" : "text-yellow-500"
                            }`}>
                              {drone.status === "active" ? "On patrol" : "Standby"}
                            </span>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleMessageOfficer(drone.assignedOfficer)}
                          className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                        >
                          <MessageSquare className="w-4 h-4 text-neutral-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h4 className="text-white text-sm mb-3">Quick Actions</h4>
                  <div className="space-y-2">
                    <button 
                      onClick={handleBroadcastEmergency}
                      className="w-full px-4 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg text-sm flex items-center gap-2 transition-colors"
                    >
                      <AlertTriangle className="w-4 h-4" />
                      <span>Broadcast Emergency</span>
                    </button>
                    <button 
                      onClick={handleOpenGroupChannel}
                      className="w-full px-4 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm flex items-center gap-2 transition-colors"
                    >
                      <Radio className="w-4 h-4" />
                      <span>Open Group Channel</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - Selected Drone Details */}
        {activeDrone && activeTab === "map" && (
          <div className="w-96 border-l border-neutral-800 bg-neutral-900/30 overflow-y-auto">
            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white">Drone {activeDrone.name}</h3>
                  <button 
                    onClick={() => showNotification('info', 'Drone settings opened')}
                    className="w-8 h-8 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Settings className="w-4 h-4 text-neutral-300" />
                  </button>
                </div>
                
                <div className="relative rounded-xl overflow-hidden mb-4">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1573523684550-bf41fa640cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMG5pZ2h0fGVufDF8fHx8MTc2Mzg4NjIxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Live feed"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 bg-red-500/80 backdrop-blur-sm rounded-lg">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    <span className="text-white text-sm">LIVE FEED</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex gap-2">
                    <button 
                      onClick={() => toggleRecording(activeDrone.id)}
                      className={`flex-1 px-3 py-2 backdrop-blur-sm hover:bg-neutral-800 border rounded-lg flex items-center justify-center gap-2 transition-colors ${
                        isRecording[activeDrone.id] 
                          ? 'bg-red-500/80 border-red-500' 
                          : 'bg-neutral-900/80 border-neutral-700'
                      }`}
                    >
                      <MonitorPlay className="w-4 h-4 text-white" />
                      <span className="text-white text-sm">{isRecording[activeDrone.id] ? 'Stop' : 'Record'}</span>
                    </button>
                    <button 
                      onClick={() => showNotification('info', 'Snapshot captured')}
                      className="px-3 py-2 bg-neutral-900/80 backdrop-blur-sm hover:bg-neutral-800 border border-neutral-700 rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Zap className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-neutral-400 text-sm">Status</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      activeDrone.status === "active" ? "bg-green-500/20 text-green-400" :
                      activeDrone.status === "shutting_down" ? "bg-orange-500/20 text-orange-400" :
                      activeDrone.status === "offline" ? "bg-red-500/20 text-red-400" :
                      "bg-yellow-500/20 text-yellow-400"
                    }`}>
                      {activeDrone.status === "shutting_down" ? "shutting down" : activeDrone.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-neutral-400 text-xs mb-1">Battery</div>
                      <div className="text-white">{activeDrone.battery}%</div>
                    </div>
                    <div>
                      <div className="text-neutral-400 text-xs mb-1">Altitude</div>
                      <div className="text-white">{activeDrone.altitude}m</div>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-800/50 border border-neutral-700 rounded-xl p-4">
                  <div className="text-neutral-400 text-sm mb-3">Assigned Officer</div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm">{activeDrone.assignedOfficer.split(" ")[1]?.[0] || activeDrone.assignedOfficer[0]}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-sm">{activeDrone.assignedOfficer}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <Signal className="w-3 h-3 text-green-500" />
                        <span className="text-green-500 text-xs">Connected</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-white text-sm mb-3">Drone Controls</h4>
                <div className="space-y-2">
                  <button 
                    onClick={handleNavigateToLocation}
                    className="w-full px-4 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Navigate to Location</span>
                  </button>
                  <button 
                    onClick={handleStartTracking}
                    className="w-full px-4 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Start Tracking</span>
                  </button>
                  <button 
                    onClick={handleReturnToBase}
                    className="w-full px-4 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Return to Base</span>
                  </button>
                  
                  {(activeDrone.status === "active" || activeDrone.status === "standby") && (
                    <button
                      onClick={() => openShutdownModal(activeDrone.id, activeDrone.name)}
                      className="w-full px-4 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Power className="w-4 h-4" />
                      <span>Emergency Shutdown</span>
                    </button>
                  )}

                  {activeDrone.status === "shutting_down" && (
                    <div className="w-full px-4 py-3 bg-orange-500/10 border border-orange-500/30 rounded-lg text-sm flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 text-orange-400 animate-spin" />
                      <span className="text-orange-400">Shutting Down...</span>
                    </div>
                  )}

                  {activeDrone.status === "offline" && (
                    <div className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-sm flex items-center justify-center gap-2">
                      <Power className="w-4 h-4 text-neutral-500" />
                      <span className="text-neutral-500">Drone Offline</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Emergency Shutdown Modal */}
      {shutdownModal.isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border-b border-red-500/30 p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-500/20 border-2 border-red-500 rounded-xl flex items-center justify-center">
                    <AlertOctagon className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white text-lg">Emergency Shutdown</h3>
                    <p className="text-neutral-400 text-sm">Drone {shutdownModal.droneName}</p>
                  </div>
                </div>
                {!isShuttingDown && (
                  <button
                    onClick={closeShutdownModal}
                    className="w-8 h-8 hover:bg-neutral-800 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-neutral-400" />
                  </button>
                )}
              </div>
            </div>

            <div className="p-6">
              {shutdownSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500/20 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Power className="w-8 h-8 text-green-500" />
                  </div>
                  <p className="text-white mb-2">Shutdown Complete</p>
                  <p className="text-neutral-400 text-sm">{shutdownSuccess}</p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-red-400 text-sm mb-1">Warning: This action cannot be undone</p>
                          <p className="text-neutral-400 text-xs">
                            The drone will immediately cease all operations, stop transmission, and initiate landing procedures. This should only be used in emergency situations.
                          </p>
                        </div>
                      </div>
                    </div>

                    <label className="block text-neutral-400 text-sm mb-2">
                      Shutdown Reason <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={shutdownReason}
                      onChange={(e) => setShutdownReason(e.target.value)}
                      placeholder="Enter reason for emergency shutdown (e.g., security breach, malfunction, unauthorized access...)"
                      disabled={isShuttingDown}
                      className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 outline-none focus:border-blue-500 transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                      rows={4}
                    />
                    {shutdownError && (
                      <p className="text-red-400 text-xs mt-2">{shutdownError}</p>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={closeShutdownModal}
                      disabled={isShuttingDown}
                      className="flex-1 px-4 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleEmergencyShutdown}
                      disabled={isShuttingDown || !shutdownReason.trim()}
                      className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isShuttingDown ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Shutting Down...</span>
                        </>
                      ) : (
                        <>
                          <Power className="w-4 h-4" />
                          <span>Shutdown Drone</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-neutral-500 text-xs text-center mt-4">
                    This action will be logged for security audit purposes
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
