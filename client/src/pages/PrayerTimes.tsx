import { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { format, addDays, startOfWeek, addMonths, subMonths } from "date-fns";

export default function PrayerTimes() {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Mock generation of prayer times for the month
  const generateMonthSchedule = () => {
    return Array.from({ length: 30 }).map((_, i) => {
       const date = addDays(startOfWeek(currentDate), i);
       return {
         date: date,
         fajr: "04:30",
         sunrise: "06:00",
         dhuhr: "12:15",
         asr: "15:45",
         maghrib: "18:20",
         isha: "19:45"
       };
    });
  };

  const schedule = generateMonthSchedule();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-primary text-primary-foreground p-6 pt-12 rounded-b-3xl shadow-lg z-10 sticky top-0">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Prayer Schedule</h1>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full">
            <Calendar className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex items-center justify-between bg-white/10 backdrop-blur-md rounded-xl p-2">
           <Button variant="ghost" size="icon" onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="text-white hover:bg-white/20">
             <ChevronLeft className="w-5 h-5" />
           </Button>
           <span className="font-medium text-lg">{format(currentDate, "MMMM yyyy")}</span>
           <Button variant="ghost" size="icon" onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="text-white hover:bg-white/20">
             <ChevronRight className="w-5 h-5" />
           </Button>
        </div>
        
        <div className="flex items-center gap-2 mt-4 text-emerald-100 text-sm">
           <MapPin className="w-4 h-4" />
           <span>London, UK</span>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-4 pb-24">
        <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
           <div className="grid grid-cols-7 bg-muted/50 p-3 text-xs font-semibold text-muted-foreground text-center border-b border-border">
              <div className="col-span-2 text-left pl-2">Date</div>
              <div>Fajr</div>
              <div>Dhuhr</div>
              <div>Asr</div>
              <div>Magh</div>
              <div>Isha</div>
           </div>
           <div className="divide-y divide-border/50">
             {schedule.map((day, i) => {
               const isToday = format(day.date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
               return (
                 <div key={i} className={`grid grid-cols-7 p-3 text-xs text-center items-center ${isToday ? 'bg-primary/5 font-medium' : ''}`}>
                    <div className="col-span-2 text-left pl-2 flex flex-col">
                       <span className={isToday ? 'text-primary' : 'text-foreground'}>{format(day.date, "dd MMM")}</span>
                       <span className="text-[10px] text-muted-foreground">{format(day.date, "EEE")}</span>
                    </div>
                    <div className="text-muted-foreground">{day.fajr}</div>
                    <div className="text-muted-foreground">{day.dhuhr}</div>
                    <div className="text-muted-foreground">{day.asr}</div>
                    <div className="text-muted-foreground">{day.maghrib}</div>
                    <div className="text-muted-foreground">{day.isha}</div>
                 </div>
               );
             })}
           </div>
        </div>
      </div>
    </div>
  );
}
