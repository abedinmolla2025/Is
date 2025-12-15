import { useState } from "react";
import { ChevronLeft, Volume2, Bookmark, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

// Mock Surah Data
const surahs = Array.from({ length: 114 }).map((_, i) => ({
  number: i + 1,
  nameEnglish: ["Al-Fatiha", "Al-Baqarah", "Al-Imran", "An-Nisa", "Al-Ma'idah", "Al-An'am", "Al-A'raf", "Al-Anfal", "At-Tawbah", "Yunus"][i % 10] || `Surah ${i + 1}`,
  nameArabic: ["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس"][i % 10] || "سورة",
  verses: 7 + i * 10,
  revelation: i < 85 ? "Meccan" : "Medinan",
}));

export default function Quran() {
  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-primary text-primary-foreground shadow-lg z-10 rounded-b-3xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Noble Quran</h1>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10 rounded-full">
             <Bookmark className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Last Read Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-between border border-white/20">
          <div>
            <p className="text-xs text-emerald-100 mb-1">Last Read</p>
            <h3 className="font-semibold text-lg">Al-Baqarah</h3>
            <p className="text-xs text-emerald-100">Ayah 255</p>
          </div>
          <Button size="sm" variant="secondary" className="rounded-full px-6 bg-white text-primary hover:bg-white/90">
            Continue
          </Button>
        </div>
      </header>

      {/* Surah List */}
      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-2 pb-24">
          {surahs.map((surah) => (
            <Link key={surah.number} href={`/quran/${surah.number}`}>
              <div className="group flex items-center justify-between p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-colors cursor-pointer shadow-sm mb-2">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold font-mono text-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {surah.number}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{surah.nameEnglish}</h3>
                    <p className="text-xs text-muted-foreground">{surah.revelation} • {surah.verses} Verses</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-arabic text-xl text-primary font-medium">{surah.nameArabic}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
