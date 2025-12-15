import { useState, useEffect } from "react";
import { Compass as CompassIcon, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import bgPattern from "@assets/generated_images/subtle_islamic_geometric_pattern_background.png";

export default function Qibla() {
  const [heading, setHeading] = useState(0);
  
  // Simulate compass movement
  useEffect(() => {
    const interval = setInterval(() => {
       // Random slight movement to simulate sensor noise
       setHeading(prev => prev + (Math.random() - 0.5) * 2);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const qiblaDirection = 118; // Example for London relative to North

  return (
    <div className="h-screen flex flex-col relative bg-slate-50 dark:bg-slate-950 overflow-hidden">
       <div 
        className="absolute inset-0 opacity-5 pointer-events-none z-0"
        style={{ backgroundImage: `url(${bgPattern})`, backgroundSize: '300px' }}
      />

      <header className="pt-12 px-6 pb-4 z-10 text-center">
         <h1 className="text-2xl font-bold">Qibla Finder</h1>
         <p className="text-muted-foreground text-sm">Point your device towards Makkah</p>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center relative z-10">
         
         {/* Compass Housing */}
         <div className="relative w-72 h-72 rounded-full border-4 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl flex items-center justify-center">
            
            {/* Degree marks */}
            {Array.from({ length: 12 }).map((_, i) => (
               <div 
                 key={i} 
                 className="absolute w-1 h-3 bg-slate-300 dark:bg-slate-700" 
                 style={{ 
                    top: '10px', 
                    left: '50%', 
                    transformOrigin: '0 134px', 
                    transform: `translateX(-50%) rotate(${i * 30}deg)` 
                 }}
               />
            ))}

            {/* Rotating Compass Dial */}
            <div 
              className="absolute w-60 h-60 rounded-full border border-slate-100 dark:border-slate-800 transition-transform duration-500 ease-out"
              style={{ transform: `rotate(${-heading}deg)` }}
            >
                {/* North Indicator */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 text-red-500 font-bold text-xs">N</div>
                
                {/* Kaaba Icon (Target) */}
                <div 
                   className="absolute left-1/2 -translate-x-1/2"
                   style={{ 
                      top: '20px', 
                      height: '100px', 
                      transformOrigin: 'bottom center',
                      transform: `translateX(-50%) rotate(${qiblaDirection}deg) translateY(-120px)`
                   }}
                >
                   <div className="relative flex flex-col items-center" style={{ transform: `rotate(${-qiblaDirection}deg)` }}>
                      <div className="w-8 h-8 bg-black rounded-sm border border-gold shadow-lg mb-1"></div>
                      <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-primary"></div>
                   </div>
                </div>
            </div>

            {/* Center Pin */}
            <div className="w-4 h-4 bg-primary rounded-full z-20 shadow-sm border-2 border-white"></div>
         </div>

         <div className="mt-12 bg-white dark:bg-slate-900 px-6 py-3 rounded-full shadow-lg border border-border flex items-center gap-3">
             <div className="flex flex-col items-center">
                <span className="text-[10px] text-muted-foreground font-medium uppercase">Qibla</span>
                <span className="font-bold font-mono">{qiblaDirection}°</span>
             </div>
             <div className="w-px h-8 bg-border"></div>
             <div className="flex flex-col items-center">
                <span className="text-[10px] text-muted-foreground font-medium uppercase">Current</span>
                <span className="font-bold font-mono">{Math.round(heading)}°</span>
             </div>
         </div>

      </main>
    </div>
  );
}
