import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Navigation, Leaf, Accessibility, Bus, Bike, Zap, MapPin, Clock, TrendingUp } from "lucide-react";

export function SmartMapScreen() {
  const locations = [
    { name: "Malfa Hall", x: "25%", y: "20%", type: "venue" },
    { name: "City Hub", x: "60%", y: "35%", type: "hub" },
    { name: "Misk Club", x: "40%", y: "50%", type: "venue" },
    { name: "Culinary Park", x: "70%", y: "60%", type: "food" },
    { name: "Arts Wadi", x: "30%", y: "75%", type: "culture" },
  ];

  const vehicles = [
    { icon: Bus, x: "45%", y: "30%", color: "purple", label: "Bus" },
    { icon: Bike, x: "55%", y: "45%", color: "purple", label: "E-Bike" },
    { icon: Zap, x: "35%", y: "60%", color: "purple", label: "Scooter" },
    { icon: Zap, x: "65%", y: "25%", color: "green", label: "EV Charger" },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-neutral-950 relative overflow-hidden">
      {/* Map container */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1678653091742-e3c0e8ea3657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3BvZ3JhcGhpYyUyMHRlcnJhaW4lMjBtYXB8ZW58MXx8fHwxNzYzNjM5MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Smart Map"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-neutral-950/50" />

        {/* Location markers */}
        {locations.map((loc, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{ left: loc.x, top: loc.y, transform: "translate(-50%, -50%)" }}
          >
            <div className="relative group cursor-pointer">
              <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse">
                <div className="absolute inset-0 bg-purple-400 rounded-full animate-ping" />
              </div>
              <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                <div className="bg-neutral-900/90 backdrop-blur-xl border border-purple-400/50 rounded-lg px-2 py-1">
                  <span className="text-white text-xs">{loc.name}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Vehicle markers */}
        {vehicles.map((vehicle, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{ left: vehicle.x, top: vehicle.y, transform: "translate(-50%, -50%)" }}
          >
            <div className={`w-8 h-8 ${vehicle.color === 'purple' ? 'bg-purple-500/20 border-purple-400' : 'bg-green-600/20 border-green-500'} backdrop-blur-xl border rounded-full flex items-center justify-center animate-pulse`}>
              <vehicle.icon className={`w-4 h-4 ${vehicle.color === 'purple' ? 'text-purple-400' : 'text-green-500'}`} />
            </div>
          </div>
        ))}

        {/* Heat map overlay */}
        <div className="absolute top-[40%] right-[20%] w-32 h-32 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[30%] left-[30%] w-24 h-24 bg-yellow-500/20 rounded-full blur-3xl" />
      </div>

      {/* Top controls */}
      <div className="absolute top-0 left-0 right-0 pt-14 px-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-white/10 rounded-2xl blur-sm" />
            <div className="relative bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-400" />
              <input
                type="text"
                placeholder="Where to?"
                className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none text-sm"
              />
            </div>
          </div>
          <button className="relative group">
            <div className="absolute inset-0 bg-purple-500/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-12 h-12 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-purple-400/50 transition-colors">
              <Navigation className="w-5 h-5 text-purple-400" />
            </div>
          </button>
        </div>

        {/* Toggle chips */}
        <div className="flex gap-2 mt-4">
          <button className="relative group">
            <div className="absolute inset-0 bg-green-600/20 rounded-full blur-md" />
            <div className="relative bg-green-600/20 backdrop-blur-xl border border-green-500/50 rounded-full px-4 py-2 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-green-500" />
              <span className="text-green-500 text-xs">Eco Route</span>
            </div>
          </button>
          <button className="relative group">
            <div className="absolute inset-0 bg-white/5 rounded-full blur-md" />
            <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 flex items-center gap-2 group-hover:border-purple-400/50 transition-colors">
              <Accessibility className="w-4 h-4 text-white" />
              <span className="text-white text-xs">Accessible</span>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom drawer */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="relative mx-4 mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/90 backdrop-blur-2xl border border-white/20 rounded-3xl p-5">
            {/* Drag handle */}
            <div className="flex justify-center mb-4">
              <div className="w-12 h-1 bg-neutral-700 rounded-full" />
            </div>

            <h3 className="text-white mb-3">Available Now</h3>

            <div className="space-y-3">
              {/* Bus option */}
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-purple-500/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-3 flex items-center gap-3 group-hover:border-purple-400/50 transition-colors">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Bus className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm">Shuttle Bus</span>
                      <span className="text-green-500 text-sm">5 min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-neutral-400" />
                      <span className="text-neutral-400 text-xs">Next: City Hub → Malfa Hall</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* E-Bike option */}
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-purple-500/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-3 flex items-center gap-3 group-hover:border-purple-400/50 transition-colors">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Bike className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm">E-Bike</span>
                      <span className="text-green-500 text-sm">3 nearby</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      <span className="text-neutral-400 text-xs">85% battery • 12 min walk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}