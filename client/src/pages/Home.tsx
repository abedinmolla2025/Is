import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Import generated assets (placeholder paths until generation completes)
import prayingManImg from "@assets/generated_images/3d_muslim_man_praying_illustration.png";
import quranIcon from "@assets/generated_images/3d_green_quran_icon.png";
import azkarIcon from "@assets/generated_images/3d_praying_hands_azkar_icon.png";
import nearbyIcon from "@assets/generated_images/3d_location_pin_icon.png";
import qiblaIcon from "@assets/generated_images/3d_qibla_compass_icon.png";
import tasbihIcon from "@assets/generated_images/3d_tasbih_beads_icon.png";
import trackerIcon from "@assets/generated_images/3d_calendar_tracker_icon.png";

export default function Home() {
  const hijriDate = "Jumada II 21, 1447 AH";
  const currentTime = "4:49";
  const period = "AM";
  const nextPrayerCountdown = "05 : 09 : 43";
  const currentPrayer = "Fajr";

  const quickActions = [
    { label: "Quran", icon: quranIcon, href: "/quran" },
    { label: "Azkar", icon: azkarIcon, href: "/quran" }, // Using Quran for now
    { label: "Nearby", icon: nearbyIcon, href: "/qibla" }, // Using Qibla for now
    { label: "Qibla", icon: qiblaIcon, href: "/qibla" },
    { label: "Tasbih", icon: tasbihIcon, href: "/tracker" },
    { label: "Tracker", icon: trackerIcon, href: "/tracker" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      
      {/* Main Container */}
      <div className="px-4 pt-4 space-y-6">

        {/* Hero Card */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[2/1] bg-[#00C853] rounded-[2rem] overflow-hidden shadow-xl text-white">
           {/* Background Elements (if any) */}
           <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              {/* Optional pattern overlay */}
           </div>

           {/* Content */}
           <div className="relative z-10 p-6 h-full flex flex-col justify-between">
              
              {/* Top Row */}
              <div className="flex justify-between items-start">
                 <p className="text-sm font-medium opacity-90">{hijriDate}</p>
                 <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold">
                    Wemu
                 </div>
              </div>

              {/* Middle Section */}
              <div className="flex-1 flex flex-col justify-center mt-4">
                 <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl font-bold">{currentPrayer}</span>
                    <span className="opacity-80">Before Sunrise</span>
                 </div>
                 
                 <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-bold tracking-tight">{currentTime}</span>
                    <span className="text-xl font-medium opacity-80">{period}</span>
                 </div>

                 <p className="mt-2 text-sm font-medium opacity-90">
                    Next prayer in {nextPrayerCountdown}
                 </p>
              </div>

              {/* Bottom Row */}
              <div className="flex justify-between items-end mt-4">
                 <span className="text-sm font-medium opacity-90 mb-2">Tap to view more prayer times</span>
                 <Link href="/prayer-times">
                    <Button size="icon" className="rounded-full bg-white/20 hover:bg-white/30 text-white w-10 h-10 border border-white/30">
                       <ArrowRight className="w-5 h-5" />
                    </Button>
                 </Link>
              </div>
           </div>

           {/* 3D Illustration Positioned Absolute Right */}
           <div className="absolute bottom-0 right-0 w-1/2 h-4/5 pointer-events-none flex items-end justify-end">
              <img 
                 src={prayingManImg} 
                 alt="Praying Man" 
                 className="object-contain h-full w-full object-bottom transform translate-x-4 translate-y-4"
              />
           </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-y-6 gap-x-4 pt-4">
           {quickActions.map((action, i) => (
              <Link key={action.label} href={action.href}>
                 <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex flex-col items-center gap-2 cursor-pointer group"
                 >
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center transition-transform group-hover:scale-105">
                       <img 
                          src={action.icon} 
                          alt={action.label} 
                          className="w-full h-full object-contain drop-shadow-md"
                       />
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{action.label}</span>
                 </motion.div>
              </Link>
           ))}
        </div>

      </div>
    </div>
  );
}
