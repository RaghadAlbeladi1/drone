import { MiskLogo } from "./MiskLogo";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function SplashScreen() {
  return (
    <div className="w-[390px] h-[844px] bg-neutral-950 relative overflow-hidden">
      {/* Futuristic map background */}
      <div className="absolute inset-0 opacity-30">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1651908584684-338bbe0b1551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2l0eSUyMG1hcCUyMGFlcmlhbHxlbnwxfHx8fDE3NjM2MzkxMjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Misk City Map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated glow lines */}
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60 animate-pulse" />
        <div className="absolute top-[40%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-300 to-transparent opacity-40 animate-pulse delay-150" />
        <div className="absolute top-[60%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50 animate-pulse delay-300" />
        <div className="absolute top-[80%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-45 animate-pulse delay-500" />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/10 via-neutral-950/80 to-neutral-950" />

      {/* Logo centered */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 blur-3xl opacity-40">
            <MiskLogo className="w-48 h-16 text-purple-400" />
          </div>
          <MiskLogo className="w-48 h-16 text-white relative z-10" />
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="absolute bottom-20 left-0 right-0 text-center">
        <p className="text-purple-400 tracking-[0.3em] text-xs opacity-80">SMART MOBILITY</p>
      </div>
    </div>
  );
}