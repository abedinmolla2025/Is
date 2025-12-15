import { Link, useLocation } from "wouter";
import { Home, BookOpen, Compass, Watch, Settings, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Watch, label: "Prayer", href: "/prayer-times" },
    { icon: BookOpen, label: "Quran", href: "/quran" },
    { icon: Compass, label: "Qibla", href: "/qibla" },
    { icon: Calendar, label: "Tracker", href: "/tracker" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans pb-20 relative overflow-hidden">
      {/* Content Area */}
      <main className="max-w-md mx-auto min-h-screen bg-background relative z-10 shadow-2xl">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-card/80 backdrop-blur-md border-t border-border/50 pb-safe">
        <div className="max-w-md mx-auto flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a className={cn(
                  "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-primary/70"
                )}>
                  <item.icon className={cn(
                    "w-6 h-6 transition-transform duration-200",
                    isActive && "scale-110"
                  )} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </a>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
