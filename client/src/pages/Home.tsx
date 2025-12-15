import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Import generated assets
import prayingManImg from "@assets/generated_images/3d_muslim_man_praying_on_green_background.png";
import quranIcon from "@assets/generated_images/high_quality_3d_quran_on_stand_icon.png";
import azkarIcon from "@assets/generated_images/high_quality_3d_praying_hands_icon.png";
import nearbyIcon from "@assets/generated_images/high_quality_3d_map_pin_icon.png";
import qiblaIcon from "@assets/generated_images/high_quality_3d_qibla_compass_icon.png";
import tasbihIcon from "@assets/generated_images/high_quality_3d_tasbih_beads_icon.png";
import trackerIcon from "@assets/generated_images/high_quality_3d_tracker_clipboard_icon.png";

export default function Home() {
  const hijriDate = "Jumada II 21, 1447 AH";
  const currentTime = "4:49";
  const period = "AM";
  const nextPrayerCountdown = "05 : 09 : 43";
  const currentPrayer = "Fajr";

  const quickActions = [
    { label: "Quran", icon: quranIcon, href: "/quran" },
    { label: "Azkar", icon: azkarIcon, href: "/quran" }, 
    { label: "Nearby", icon: nearbyIcon, href: "/qibla" }, 
    { label: "Qibla", icon: qiblaIcon, href: "/qibla" },
    { label: "Tasbih", icon: tasbihIcon, href: "/tracker" },
    { label: "Tracker", icon: trackerIcon, href: "/tracker" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 font-sans">
      
      {/* Main Container */}
      <div className="px-4 pt-4 space-y-8">

        {/* Hero Card */}
        <div className="relative w-full bg-[#00C853] rounded-[2rem] overflow-hidden shadow-lg shadow-green-500/20 text-white h-[280px]">
           
           {/* Content Wrapper */}
           <div className="relative z-20 p-6 h-full flex flex-col">
              
              {/* Top Row */}
              <div className="flex justify-between items-start mb-6">
                 <p className="text-sm font-medium opacity-90 tracking-wide">{hijriDate}</p>
                 <div className="bg-[#00E676] px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm">
                    Wemu
                 </div>
              </div>

              {/* Main Info */}
              <div className="flex-1 flex flex-col justify-start">
                 <div className="flex items-center gap-3 mb-1">
                    <span className="text-3xl font-bold tracking-tight">{currentPrayer}</span>
                    <span className="text-base font-medium opacity-80">Before Sunrise</span>
                 </div>
                 
                 <div className="flex items-baseline gap-1 -ml-1">
                    <span className="text-[5rem] font-bold leading-none tracking-tighter">{currentTime}</span>
                    <span className="text-xl font-medium opacity-80 ml-1">{period}</span>
                 </div>

                 <p className="mt-4 text-sm font-medium opacity-90 tracking-wide">
                    Next prayer in {nextPrayerCountdown}
                 </p>
              </div>

              {/* Bottom Row */}
              <div className="flex justify-between items-end mt-auto">
                 <span className="text-sm font-medium opacity-80">Tap to view more prayer times</span>
              </div>
           </div>

           {/* 3D Illustration Area */}
           <div className="absolute bottom-0 right-0 w-[55%] h-[85%] pointer-events-none z-10">
               {/* Gradient Mask to blend the image left edge if color doesn't match perfectly */}
               <div className="absolute inset-0 bg-gradient-to-r from-[#00C853] via-transparent to-transparent z-20"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-[#00C853] via-transparent to-transparent z-20"></div>
               
              <img 
                 src={prayingManImg} 
                 alt="Praying Man" 
                 className="object-cover h-full w-full object-center mix-blend-normal"
                 style={{ maskImage: 'linear-gradient(to left, black 70%, transparent 100%)' }} 
              />
              
              {/* Arrow Button Overlay on top of image area */}
              <div className="absolute bottom-6 right-6 z-30">
                 <Link href="/prayer-times">
                    <Button size="icon" className="rounded-full bg-white/20 hover:bg-white/30 text-white w-12 h-12 border border-white/40 backdrop-blur-sm transition-transform hover:scale-105 active:scale-95">
                       <ArrowRight className="w-6 h-6" />
                    </Button>
                 </Link>
              </div>
           </div>

        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-4 gap-y-8 gap-x-4">
           {quickActions.map((action, i) => (
              <Link key={action.label} href={action.href}>
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                    className="flex flex-col items-center gap-3 cursor-pointer group"
                 >
                    <div className="relative w-[72px] h-[72px] bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-slate-50 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
                       <img 
                          src={action.icon} 
                          alt={action.label} 
                          className="w-14 h-14 object-contain drop-shadow-sm transform transition-transform group-hover:rotate-3"
                       />
                    </div>
                    <span className="text-sm font-medium text-slate-700 tracking-tight group-hover:text-primary transition-colors">{action.label}</span>
                 </motion.div>
              </Link>
           ))}
        </div>

      </div>
    </div>
  );
}
