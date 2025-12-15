import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import bgPattern from "@assets/generated_images/subtle_islamic_geometric_pattern_background.png";

export default function Tasbih() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);

  const increment = () => {
    setCount(c => c + 1);
    // Vibrate if supported
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="h-screen flex flex-col relative overflow-hidden bg-background">
       <div 
        className="absolute inset-0 opacity-5 pointer-events-none z-0"
        style={{ backgroundImage: `url(${bgPattern})`, backgroundSize: '300px' }}
      />
      
      <header className="pt-12 px-6 pb-4 z-10 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-foreground">Digital Tasbih</h1>
        <Button variant="ghost" size="icon" onClick={reset}>
          <RotateCcw className="w-5 h-5 text-muted-foreground" />
        </Button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center z-10 relative">
        
        {/* Counter Display */}
        <div className="mb-12 text-center">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-2">SubhanAllah</h2>
            <div className="text-8xl font-mono font-bold text-primary tabular-nums">
                {count.toString().padStart(2, '0')}
            </div>
            <p className="text-muted-foreground text-sm mt-2">Target: {target}</p>
        </div>

        {/* Big Tap Button */}
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={increment}
            className="w-64 h-64 rounded-full bg-gradient-to-br from-primary to-emerald-600 shadow-2xl flex items-center justify-center border-8 border-emerald-100 dark:border-emerald-900/30 group outline-none focus:ring-4 focus:ring-primary/30"
        >
            <div className="w-56 h-56 rounded-full border-2 border-white/20 flex items-center justify-center">
                <span className="text-white/50 text-sm font-medium uppercase tracking-widest group-hover:text-white/80 transition-colors">Tap to Count</span>
            </div>
        </motion.button>
      </main>
      
      {/* Target Selector */}
      <div className="pb-32 px-6 flex justify-center gap-4 z-10">
         {[33, 99, 100].map(val => (
             <Button 
                key={val}
                variant={target === val ? "default" : "outline"}
                onClick={() => setTarget(val)}
                className="rounded-full w-16 h-10"
             >
                {val}
             </Button>
         ))}
      </div>
    </div>
  );
}
