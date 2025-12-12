import { MiskLogo } from "./MiskLogo";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Map, Sparkles, Layers, ParkingCircle, Accessibility, Bus, Leaf, TrendingDown } from "lucide-react";

export function HomeScreen() {
  const tiles = [
    { icon: Map, label: "Smart Map", color: "purple" },
    { icon: Sparkles, label: "Mobility Assistant", color: "blue" },
    { icon: Layers, label: "MaaS", color: "purple" },
    { icon: ParkingCircle, label: "Smart Parking", color: "orange" },
    { icon: Accessibility, label: "Accessibility", color: "purple" },
    { icon: Bus, label: "Shuttle", color: "pink" },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-neutral-950 relative overflow-hidden">
      {/* Header */}
      <div className="relative z-10 px-6 pt-14 pb-6 bg-gradient-to-b from-neutral-950 via-neutral-950/90 to-transparent">
        <div className="flex items-center justify-between mb-6">
          <MiskLogo className="w-24 h-8 text-white" />
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
            <span className="text-white text-sm">JD</span>
          </div>
        </div>
        <div>
          <h2 className="text-white mb-1">Good Morning</h2>
          <p className="text-neutral-400 text-sm">Let's navigate Misk City</p>
        </div>
      </div>

      {/* Map preview */}
      <div className="relative mx-6 mb-6 h-[200px] rounded-3xl overflow-hidden group cursor-pointer">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1678653091742-e3c0e8ea3657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3BvZ3JhcGhpYyUyMHRlcnJhaW4lMjBtYXB8ZW58MXx8fHwxNzYzNjM5MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Map preview"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-purple-950/20 to-transparent" />
        
        {/* Live markers */}
        <div className="absolute top-4 left-4 w-3 h-3 bg-purple-400 rounded-full animate-pulse">
          <div className="absolute inset-0 bg-purple-400 rounded-full animate-ping" />
        </div>
        <div className="absolute top-12 right-8 w-3 h-3 bg-purple-500 rounded-full animate-pulse">
          <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping" />
        </div>
        <div className="absolute bottom-8 left-12 w-3 h-3 bg-purple-300 rounded-full animate-pulse">
          <div className="absolute inset-0 bg-purple-300 rounded-full animate-ping" />
        </div>

        {/* Glass overlay */}
        <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3">
          <div className="flex items-center gap-2">
            <Map className="w-4 h-4 text-purple-400" />
            <span className="text-white text-sm">View Live Smart Map</span>
          </div>
        </div>
      </div>

      {/* Quick access tiles */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4 text-sm tracking-wide">Quick Access</h3>
        <div className="grid grid-cols-3 gap-3">
          {tiles.map((tile, idx) => (
            <button
              key={idx}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-${tile.color}-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 group-hover:border-purple-400/50 transition-colors">
                <tile.icon className="w-6 h-6 text-purple-400" />
                <span className="text-white text-xs text-center">{tile.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Sustainability stats */}
      <div className="px-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 to-green-700/10 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-green-600/30 rounded-3xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-green-600/20 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <h4 className="text-white text-sm">Sustainability Impact</h4>
                <p className="text-green-500 text-xs">This month</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <TrendingDown className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 text-xs">CO₂ Saved</span>
                </div>
                <p className="text-white">24.5 kg</p>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <Leaf className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 text-xs">Green Miles</span>
                </div>
                <p className="text-white">156 km</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}