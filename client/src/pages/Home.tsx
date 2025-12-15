import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sunrise, Sun, Sunset, CloudMoon, MapPin, ChevronRight, BookOpen, Quote, Compass } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Link } from "wouter";
import bgPattern from "@assets/generated_images/subtle_islamic_geometric_pattern_background.png";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState("01:23:45");

  // Mock Hijri Date
  const hijriDate = "14 Ramadan, 1445";

  // Mock Next Prayer
  const nextPrayer = {
    name: "Asr",
    time: "15:45",
  };

  return (
    <div className="relative min-h-screen">
       {/* Background Pattern */}
       <div 
        className="absolute inset-0 opacity-5 pointer-events-none z-0"
        style={{ 
          backgroundImage: `url(${bgPattern})`, 
          backgroundSize: '300px'
        }}
      />

      {/* Header / Hero Section */}
      <header className="relative bg-primary text-primary-foreground pt-12 pb-24 px-6 rounded-b-[2.5rem] shadow-xl overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-emerald-800/90 z-0" />
        <div 
          className="absolute inset-0 opacity-10 mix-blend-overlay z-0" 
          style={{ backgroundImage: `url(${bgPattern})`, backgroundSize: '150px' }}
        />
        
        <div className="relative z-10 flex justify-between items-start mb-6">
          <div>
            <p className="text-emerald-100 text-sm font-medium">{hijriDate}</p>
            <h1 className="text-2xl font-bold font-sans mt-1">{format(new Date(), "EEEE, d MMMM")}</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-emerald-100 hover:bg-emerald-700/50 rounded-full">
            <MapPin className="w-5 h-5" />
          </Button>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center mt-4">
          <p className="text-emerald-200 text-sm font-medium tracking-wide uppercase">Next Prayer: {nextPrayer.name}</p>
          <div className="text-6xl font-bold tracking-tight my-2 tabular-nums">
            {nextPrayer.time}
          </div>
          <p className="text-emerald-100 text-xs">- {timeLeft} -</p>
        </div>
      </header>

      {/* Main Content overlap */}
      <div className="relative z-20 -mt-16 px-6 space-y-6 pb-24">
        
        {/* Quick Actions Grid */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Quran", icon: BookOpen, color: "bg-orange-100 text-orange-600", href: "/quran" },
            { label: "Qibla", icon: Compass, color: "bg-blue-100 text-blue-600", href: "/qibla" },
            { label: "Tasbih", icon: Sunrise, color: "bg-purple-100 text-purple-600", href: "/tracker" },
            { label: "Names", icon: Moon, color: "bg-emerald-100 text-emerald-600", href: "/names" },
          ].map((item, i) => (
            <Link key={item.label} href={item.href || "/"}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center shadow-sm hover:shadow-md transition-shadow`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Daily Verse / Dua Card */}
        <Card className="border-none shadow-md overflow-hidden group">
          <CardContent className="p-0 relative">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <BookOpen className="w-24 h-24 text-primary" />
             </div>
             <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Ayah of the Day</h3>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
                <p className="font-arabic text-2xl text-right leading-loose mb-4 text-foreground/90">
                  فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا
                </p>
                <p className="text-sm text-muted-foreground italic mb-2">
                  "For indeed, with hardship [will be] ease."
                </p>
                <p className="text-xs font-medium text-primary">- Surah Ash-Sharh [94:5]</p>
             </div>
          </CardContent>
        </Card>

        {/* Prayer Times List (Preview) */}
        <div className="bg-white dark:bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden">
          <div className="p-4 border-b border-border/50 flex justify-between items-center">
             <h3 className="font-semibold text-foreground">Prayer Times</h3>
             <Link href="/prayer-times">
               <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary">View Full Schedule</Button>
             </Link>
          </div>
          <div className="divide-y divide-border/50">
             {[
               { name: "Fajr", time: "04:30", icon: CloudMoon },
               { name: "Dhuhr", time: "12:15", icon: Sun },
               { name: "Asr", time: "15:45", icon: Sun, active: true },
               { name: "Maghrib", time: "18:20", icon: Sunset },
               { name: "Isha", time: "19:45", icon: Moon },
             ].map((prayer) => (
               <div key={prayer.name} className={`flex items-center justify-between p-4 ${prayer.active ? 'bg-primary/5' : ''}`}>
                 <div className="flex items-center gap-3">
                   <prayer.icon className={`w-5 h-5 ${prayer.active ? 'text-primary' : 'text-muted-foreground'}`} />
                   <span className={`font-medium ${prayer.active ? 'text-primary' : 'text-foreground'}`}>{prayer.name}</span>
                 </div>
                 <span className={`font-mono font-medium ${prayer.active ? 'text-primary' : 'text-muted-foreground'}`}>{prayer.time}</span>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
}
