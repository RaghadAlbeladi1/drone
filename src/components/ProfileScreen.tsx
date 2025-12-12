import { MiskLogo } from "./MiskLogo";
import { User, Bell, CreditCard, Settings, Leaf, MapPin, LogOut, ChevronRight, Award, TrendingDown } from "lucide-react";

export function ProfileScreen() {
  const menuItems = [
    { icon: User, label: "Account Details", color: "emerald" },
    { icon: Bell, label: "Notifications", color: "blue" },
    { icon: CreditCard, label: "Payment Methods", color: "purple" },
    { icon: Settings, label: "Preferences", color: "orange" },
  ];

  const savedRoutes = [
    { name: "Home → City Hub", frequency: "Daily", icon: MapPin },
    { name: "Culinary Park → Arts Wadi", frequency: "Weekly", icon: MapPin },
  ];

  return (
    <div className="w-[390px] h-[844px] bg-gradient-to-br from-neutral-950 via-neutral-900 to-purple-950/20 relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-48 h-48 bg-purple-400/10 rounded-full blur-3xl" />

      {/* Header */}
      <div className="relative z-10 px-6 pt-14 pb-6">
        <div className="flex items-center justify-between mb-6">
          <MiskLogo className="w-24 h-8 text-white" />
          <button className="w-10 h-10 bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center">
            <LogOut className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Profile card */}
      <div className="px-6 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl">JD</span>
              </div>
              <div>
                <h2 className="text-white">John Doe</h2>
                <p className="text-neutral-400 text-sm">john.doe@misk.city</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500/20 rounded-full">
                <Award className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 text-sm">Eco Champion</span>
              </div>
              <div className="px-3 py-1.5 bg-neutral-800/50 rounded-full">
                <span className="text-neutral-400 text-sm">156 trips</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainability report */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">Sustainability Report</h3>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-3xl blur-xl" />
          <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-5">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <TrendingDown className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 text-xs">CO₂ Saved</span>
                </div>
                <p className="text-white text-xl">124.8 kg</p>
                <p className="text-neutral-500 text-xs mt-1">This year</p>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <Leaf className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 text-xs">Green Miles</span>
                </div>
                <p className="text-white text-xl">847 km</p>
                <p className="text-neutral-500 text-xs mt-1">This year</p>
              </div>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <p className="text-emerald-400 text-sm">You're in the top 15% of eco-friendly commuters! 🌱</p>
            </div>
          </div>
        </div>
      </div>

      {/* Saved routes */}
      <div className="px-6 mb-6">
        <h3 className="text-white mb-4">Saved Routes</h3>
        <div className="space-y-3">
          {savedRoutes.map((route, idx) => (
            <div key={idx} className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-white/5 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between group-hover:border-emerald-400/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <route.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-white text-sm">{route.name}</span>
                    <p className="text-neutral-400 text-xs mt-1">{route.frequency}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-neutral-500" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings menu */}
      <div className="px-6">
        <h3 className="text-white mb-4">Settings</h3>
        <div className="space-y-2">
          {menuItems.map((item, idx) => (
            <button key={idx} className="w-full relative group">
              <div className="absolute inset-0 bg-white/5 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-between group-hover:border-emerald-400/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 bg-${item.color}-500/20 rounded-lg flex items-center justify-center`}>
                    <item.icon className={`w-4 h-4 text-${item.color}-400`} />
                  </div>
                  <span className="text-white text-sm">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-neutral-500" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}