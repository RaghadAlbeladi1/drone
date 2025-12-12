import { MiskLogo } from "./MiskLogo";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ParkingCircle, MapPin, Navigation, TrendingUp, Clock, AlertCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export function SmartParkingScreen() {
  const parkingZones = [
    { name: "Malfa Hall Parking", available: 12, total: 50, occupancy: 76 },
    { name: "City Hub Garage", available: 28, total: 80, occupancy: 65 },
    { name: "Culinary Park Lot", available: 5, total: 30, occupancy: 83 },
  ];

  const peakData = [
    { time: "6AM", occupancy: 20 },
    { time: "9AM", occupancy: 65 },
    { time: "12PM", occupancy: 85 },
    { time: "3PM", occupancy: 70 },
    { time: "6PM", occupancy: 90 },
    { time: "9PM", occupancy: 45 },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-neutral-950 relative overflow-hidden">
      {/* Background map */}
      <div className="absolute inset-0 opacity-15">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1678653091742-e3c0e8ea3657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3BvZ3JhcGhpYyUyMHRlcnJhaW4lMjBtYXB8ZW58MXx8fHwxNzYzNjM5MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Header */}
      <div className="relative z-10 px-6 pt-14 pb-6">
        <div className="flex items-center justify-between mb-6">
          <MiskLogo className="w-24 h-8 text-white" />
          <button className="w-10 h-10 bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center">
            <Navigation className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
            <ParkingCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white">Smart Parking</h2>
            <p className="text-neutral-400 text-sm">Real-time parking availability</p>
          </div>
        </div>
      </div>

      {/* Find my car */}
      <div className="px-6 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-2xl blur-xl" />
          <div className="relative bg-neutral-900/80 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 flex items-center gap-4 cursor-pointer">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-400" />
            </div>
            <div className="flex-1">
              <span className="text-white">Find My Parked Car</span>
              <p className="text-purple-400 text-xs mt-1">City Hub Garage, Level 2, B-14</p>
            </div>
            <Navigation className="w-5 h-5 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Parking availability */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">Available Parking</h3>
        <div className="space-y-3">
          {parkingZones.map((zone, idx) => (
            <div key={idx} className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 group-hover:border-orange-400/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-white">{zone.name}</span>
                    <div className="flex items-center gap-1 mt-1">
                      <ParkingCircle className="w-3 h-3 text-neutral-400" />
                      <span className="text-neutral-400 text-xs">{zone.available} spots available</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full ${
                    zone.occupancy > 80 
                      ? "bg-red-500/20 text-red-400" 
                      : zone.occupancy > 60 
                        ? "bg-orange-500/20 text-orange-400"
                        : "bg-emerald-500/20 text-emerald-400"
                  }`}>
                    <span className="text-xs">{zone.occupancy}%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        zone.occupancy > 80 
                          ? "bg-gradient-to-r from-red-500 to-red-600" 
                          : zone.occupancy > 60 
                            ? "bg-gradient-to-r from-orange-500 to-orange-600"
                            : "bg-gradient-to-r from-emerald-500 to-emerald-600"
                      }`}
                      style={{ width: `${zone.occupancy}%` }}
                    />
                  </div>
                  <span className="text-neutral-500 text-xs">{zone.available}/{zone.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Peak time prediction */}
      <div className="px-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-white">Peak Time Prediction</h3>
          <TrendingUp className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-5">
            <div className="h-32 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={peakData}>
                  <defs>
                    <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="time" 
                    stroke="#525252" 
                    tick={{ fill: '#a3a3a3', fontSize: 10 }}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#525252" 
                    tick={{ fill: '#a3a3a3', fontSize: 10 }}
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#171717', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="occupancy" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    fill="url(#occupancyGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-start gap-2 p-3 bg-orange-500/10 rounded-xl border border-orange-500/30">
              <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-orange-400 text-sm">Peak hours: 12PM - 2PM, 6PM - 8PM</p>
                <p className="text-neutral-400 text-xs mt-1">Consider parking at City Hub Garage for better availability</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alternative suggestions */}
      <div className="px-6">
        <h3 className="text-white mb-4">Alternative Options</h3>
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/10 rounded-2xl blur-md" />
          <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex-1">
                <span className="text-white text-sm">Reserve a spot in advance</span>
                <p className="text-blue-400 text-xs mt-1">Guaranteed parking at peak times</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}