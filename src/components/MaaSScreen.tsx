import { MiskLogo } from "./MiskLogo";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Layers, Zap, Bus, Bike, MapPin, Battery, Unlock, QrCode, ArrowRight } from "lucide-react";

export function MaaSScreen() {
  const evChargers = [
    { name: "City Hub Station", available: 3, total: 4, distance: "200m" },
    { name: "Misk Club Parking", available: 2, total: 3, distance: "450m" },
  ];

  const bikes = [
    { id: "B-1247", battery: 85, location: "Culinary Park", distance: "120m" },
    { id: "S-8934", battery: 92, location: "Arts Wadi", distance: "280m" },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-neutral-950 relative overflow-hidden">
      {/* Background map */}
      <div className="absolute inset-0 opacity-20">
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
            <QrCode className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white">Mobility as a Service</h2>
            <p className="text-neutral-400 text-sm">All transport options in one place</p>
          </div>
        </div>
      </div>

      {/* Service tabs */}
      <div className="px-6 mb-6">
        <div className="flex gap-2">
          <button className="relative group">
            <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-md" />
            <div className="relative bg-purple-500/20 backdrop-blur-xl border border-purple-400/50 rounded-full px-4 py-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 text-sm">EV Charging</span>
            </div>
          </button>
          <button className="relative">
            <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
              <Bus className="w-4 h-4 text-white" />
              <span className="text-white text-sm">Shuttle</span>
            </div>
          </button>
          <button className="relative">
            <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
              <Bike className="w-4 h-4 text-white" />
              <span className="text-white text-sm">Bikes</span>
            </div>
          </button>
        </div>
      </div>

      {/* EV Charging stations */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">EV Charging Stations</h3>
        <div className="space-y-3">
          {evChargers.map((station, idx) => (
            <div key={idx} className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-yellow-500/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 group-hover:border-yellow-400/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <span className="text-white">{station.name}</span>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-neutral-400" />
                        <span className="text-neutral-400 text-xs">{station.distance}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400">{station.available}/{station.total}</span>
                    <p className="text-neutral-500 text-xs mt-1">Available</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
                      style={{ width: `${(station.available / station.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Riyadh ↔ Misk Shuttle */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">Riyadh ↔ Misk City Shuttle</h3>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                  <Bus className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <span className="text-white">Express Shuttle</span>
                  <p className="text-blue-400 text-xs mt-1">Live tracking available</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse">
                <div className="absolute w-3 h-3 bg-blue-400 rounded-full animate-ping" />
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-sm">Next departure</span>
                <span className="text-white text-sm">12:30 PM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-sm">Journey time</span>
                <span className="text-white text-sm">25 minutes</span>
              </div>
            </div>
            <button className="w-full bg-blue-500/20 backdrop-blur-xl border border-blue-400/50 rounded-xl px-6 py-3 flex items-center justify-center gap-2">
              <span className="text-blue-400">Book Seat</span>
              <ArrowRight className="w-4 h-4 text-blue-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Bikes & Scooters */}
      <div className="px-6">
        <h3 className="text-white mb-4">Nearby Bikes & Scooters</h3>
        <div className="space-y-3">
          {bikes.map((bike, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute inset-0 bg-purple-500/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-4 group-hover:border-purple-400/50 transition-colors">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Bike className="w-6 h-6 text-purple-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white">{bike.id}</span>
                    <div className="flex items-center gap-1">
                      <Battery className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 text-sm">{bike.battery}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-neutral-400" />
                    <span className="text-neutral-400 text-xs">{bike.location} • {bike.distance}</span>
                  </div>
                </div>
                <button className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Unlock className="w-5 h-5 text-purple-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}