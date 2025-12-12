import { MiskLogo } from "./MiskLogo";
import { Sparkles, Bus, Bike, Car, Calendar, MapPin, Clock, ArrowRight, Navigation2 } from "lucide-react";

export function MobilityAssistantScreen() {
  const upcomingRides = [
    { type: "Bus", time: "2:30 PM", from: "City Hub", to: "Arts Wadi", status: "confirmed" },
    { type: "Golf Cart", time: "Tomorrow, 9:00 AM", from: "Misk Club", to: "Culinary Park", status: "scheduled" },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-gradient-to-br from-neutral-950 via-neutral-900 to-purple-950/20 relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />

      {/* Header */}
      <div className="relative z-10 px-6 pt-14 pb-6">
        <div className="flex items-center justify-between mb-6">
          <MiskLogo className="w-24 h-8 text-white" />
          <button className="w-10 h-10 bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white">Mobility Assistant</h2>
            <p className="text-neutral-400 text-sm">AI-powered ride booking</p>
          </div>
        </div>
      </div>

      {/* Request ride panel */}
      <div className="px-6 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-5">
            <h3 className="text-white mb-4">Request a Ride</h3>

            {/* From */}
            <div className="mb-3 flex items-start gap-3">
              <div className="mt-2">
                <div className="w-3 h-3 bg-emerald-400 rounded-full" />
                <div className="w-px h-8 bg-neutral-700 mx-auto my-1" />
                <div className="w-3 h-3 bg-purple-400 rounded-full" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="relative">
                  <div className="bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span className="text-white text-sm">Your Location</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <input
                      type="text"
                      placeholder="Where to?"
                      className="flex-1 bg-transparent text-white placeholder:text-neutral-500 outline-none text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle options */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <button className="relative group">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-xl blur-md" />
                <div className="relative bg-emerald-500/10 backdrop-blur-xl border border-emerald-400/50 rounded-xl p-3 flex flex-col items-center gap-1">
                  <Bus className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-400 text-xs">Bus</span>
                </div>
              </button>
              <button className="relative group">
                <div className="bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-3 flex flex-col items-center gap-1 group-hover:border-emerald-400/50 transition-colors">
                  <Car className="w-5 h-5 text-white" />
                  <span className="text-white text-xs">Golf Cart</span>
                </div>
              </button>
              <button className="relative group">
                <div className="bg-neutral-800/50 backdrop-blur-xl border border-white/10 rounded-xl p-3 flex flex-col items-center gap-1 group-hover:border-emerald-400/50 transition-colors">
                  <Bike className="w-5 h-5 text-white" />
                  <span className="text-white text-xs">E-Bike</span>
                </div>
              </button>
            </div>

            {/* Book button */}
            <button className="w-full relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500 rounded-xl blur-md opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="relative bg-gradient-to-r from-green-600 to-green-500 rounded-xl px-6 py-3 flex items-center justify-center gap-2">
                <span className="text-white">Find Ride</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming rides */}
      <div className="px-6">
        <h3 className="text-white mb-4 text-sm">Upcoming Rides</h3>
        <div className="space-y-3">
          {upcomingRides.map((ride, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                      {ride.type === "Bus" ? (
                        <Bus className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Car className="w-5 h-5 text-emerald-400" />
                      )}
                    </div>
                    <div>
                      <span className="text-white text-sm">{ride.type}</span>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3 text-neutral-400" />
                        <span className="text-neutral-400 text-xs">{ride.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full ${
                    ride.status === "confirmed" 
                      ? "bg-emerald-500/20 text-emerald-400" 
                      : "bg-blue-500/20 text-blue-400"
                  }`}>
                    <span className="text-xs capitalize">{ride.status}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-neutral-300">{ride.from}</span>
                  <ArrowRight className="w-4 h-4 text-neutral-500" />
                  <span className="text-neutral-300">{ride.to}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live tracking panel */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/90 backdrop-blur-2xl border border-emerald-500/30 rounded-3xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
              <Navigation2 className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
            <div className="flex-1">
              <span className="text-white text-sm">Track Active Ride</span>
              <p className="text-emerald-400 text-xs mt-1">Bus arriving in 3 minutes</p>
            </div>
            <ArrowRight className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}