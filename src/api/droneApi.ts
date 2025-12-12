// Mock Backend API for Drone Operations
// Simulates server-side drone control endpoints

export interface ShutdownRequest {
  droneId: string;
  reason: string;
  initiatedBy: string;
  timestamp: string;
}

export interface ShutdownResponse {
  success: boolean;
  droneId: string;
  message: string;
  shutdownTime: string;
  status: "offline" | "shutting_down";
}

// Simulate API delay
const simulateNetworkDelay = (ms: number = 1500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Mock endpoint: POST /api/drone/shutdown
export async function initiateEmergencyShutdown(
  request: ShutdownRequest
): Promise<ShutdownResponse> {
  console.log("🔴 [BACKEND] Emergency shutdown initiated:", request);
  
  // Simulate network delay
  await simulateNetworkDelay(2000);
  
  // Simulate 95% success rate (5% chance of failure for realism)
  const success = Math.random() > 0.05;
  
  if (success) {
    console.log("✅ [BACKEND] Shutdown successful for drone:", request.droneId);
    return {
      success: true,
      droneId: request.droneId,
      message: `Drone ${request.droneId} shutdown successfully. All systems offline.`,
      shutdownTime: new Date().toISOString(),
      status: "offline"
    };
  } else {
    console.log("❌ [BACKEND] Shutdown failed for drone:", request.droneId);
    throw new Error("Failed to communicate with drone. Network timeout.");
  }
}

// Mock endpoint: POST /api/drone/reboot
export async function rebootDrone(droneId: string): Promise<ShutdownResponse> {
  console.log("🔄 [BACKEND] Rebooting drone:", droneId);
  
  await simulateNetworkDelay(3000);
  
  console.log("✅ [BACKEND] Reboot successful for drone:", droneId);
  return {
    success: true,
    droneId: droneId,
    message: `Drone ${droneId} rebooted successfully. Ready for deployment.`,
    shutdownTime: new Date().toISOString(),
    status: "offline"
  };
}

// Mock endpoint: GET /api/drone/status
export async function getDroneStatus(droneId: string): Promise<{
  status: string;
  lastContact: string;
}> {
  await simulateNetworkDelay(300);
  
  return {
    status: "active",
    lastContact: new Date().toISOString()
  };
}

// Mock endpoint: POST /api/logs/shutdown
export async function logShutdownEvent(request: ShutdownRequest): Promise<void> {
  console.log("📝 [BACKEND] Logging shutdown event:", request);
  await simulateNetworkDelay(500);
  console.log("✅ [BACKEND] Event logged successfully");
}
