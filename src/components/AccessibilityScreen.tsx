import { MiskLogo } from "./MiskLogo";
import { Accessibility, UserCircle, Volume2, Contrast, MapPin, Bus, Phone, CheckCircle2, Settings } from "lucide-react";

export function AccessibilityScreen() {
  const accessibleVehicles = [
    { type: "Accessible Bus", eta: "5 min", route: "City Hub → Arts Wadi", available: true },
    { type: "Golf Cart", eta: "12 min", route: "Misk Club → Culinary Park", available: true },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-gradient-to-br from-neutral-950 via-neutral-900 to-cyan-950/20 relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />

      {/* Header */}
      <div className="relative z-10 px-6 pt-14 pb-6">
        <div className="flex items-center justify-between mb-6">
          <MiskLogo className="w-24 h-8 text-white" />
          <button className="w-10 h-10 bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center">
            <Accessibility className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white">Accessibility</h2>
            <p className="text-neutral-400 text-sm">Inclusive mobility for everyone</p>
          </div>
        </div>
      </div>

      {/* Quick settings */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4 text-sm">Accessibility Settings</h3>
        <div className="space-y-3">
          {/* High contrast mode */}
          <div className="relative">
            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md" />
            <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <Contrast className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-white">High Contrast Mode</span>
              </div>
              <div className="relative w-12 h-7 bg-emerald-500 rounded-full cursor-pointer">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full" />
              </div>
            </div>
          </div>

          {/* Voice guidance */}
          <div className="relative">
            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md" />
            <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <Volume2 className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-white">Voice Guidance</span>
              </div>
              <div className="relative w-12 h-7 bg-emerald-500 rounded-full cursor-pointer">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full" />
              </div>
            </div>
          </div>

          {/* Wheelchair routing */}
          <div className="relative">
            <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md" />
            <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <Accessibility className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-white">Wheelchair-Friendly Routes</span>
              </div>
              <div className="relative w-12 h-7 bg-emerald-500 rounded-full cursor-pointer">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Priority booking */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">Priority Booking</h3>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 text-sm">Priority access enabled</span>
            </div>
            
            {/* Location inputs */}
            <div className="mb-4 flex items-start gap-3">
              <div className="mt-2">
                <div className="w-3 h-3 bg-cyan-400 rounded-full" />
                <div className="w-px h-8 bg-neutral-700 mx-auto my-1" />
                <div className="w-3 h-3 bg-emerald-400 rounded-full" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="relative">
                  <div className="bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span className="text-white text-sm">Your Location</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <input
                      type="text"
                      placeholder="Destination"
                      className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500 rounded-xl blur-md opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="relative bg-gradient-to-r from-green-600 to-green-500 rounded-xl px-6 py-3 flex items-center justify-center gap-2">
                <span className="text-white">Book Accessible Vehicle</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Available accessible vehicles */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">Available Vehicles</h3>
        <div className="space-y-3">
          {accessibleVehicles.map((vehicle, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute inset-0 bg-cyan-500/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 group-hover:border-cyan-400/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                      <Bus className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <span className="text-white text-sm">{vehicle.type}</span>
                      <p className="text-neutral-400 text-xs mt-1">{vehicle.route}</p>
                    </div>
                  </div>
                  <span className="text-emerald-400 text-sm">{vehicle.eta}</span>
                </div>
                <div className="flex items-center gap-2 ml-13">
                  <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/20 rounded-full">
                    <Accessibility className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400 text-xs">Wheelchair accessible</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Request assistance */}
      <div className="px-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white">Request Escort Assistance</h4>
                <p className="text-purple-400 text-xs mt-1">24/7 support available</p>
              </div>
              <button className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-purple-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}