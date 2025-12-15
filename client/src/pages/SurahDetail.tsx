import { useRoute, Link } from "wouter";
import { ArrowLeft, Play, Settings, Share2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

// Mock Surah Data (Same as list, expanded)
const surahData = {
  1: {
    nameEnglish: "Al-Fatiha",
    nameArabic: "الفاتحة",
    verses: [
      { id: 1, arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful." },
      { id: 2, arabic: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ", translation: "[All] praise is [due] to Allah, Lord of the worlds -" },
      { id: 3, arabic: "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful," },
      { id: 4, arabic: "مَـٰلِكِ يَوْمِ ٱلدِّينِ", translation: "Sovereign of the Day of Recompense." },
      { id: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help." },
      { id: 6, arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", translation: "Guide us to the straight path -" },
      { id: 7, arabic: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray." },
    ]
  }
};

export default function SurahDetail() {
  const [, params] = useRoute("/quran/:id");
  const id = params?.id ? parseInt(params.id) : 1;
  const surah = surahData[id as keyof typeof surahData] || surahData[1];

  return (
    <div className="flex flex-col h-screen bg-background font-sans">
      {/* Header */}
      <header className="px-4 py-4 bg-background/95 backdrop-blur-sm sticky top-0 z-20 border-b border-border flex justify-between items-center shadow-sm">
         <div className="flex items-center gap-2">
            <Link href="/quran">
               <Button variant="ghost" size="icon" className="-ml-2">
                 <ArrowLeft className="w-5 h-5" />
               </Button>
            </Link>
            <div>
               <h1 className="font-semibold text-lg leading-none">{surah.nameEnglish}</h1>
               <span className="text-xs text-muted-foreground">Verses {surah.verses.length}</span>
            </div>
         </div>
         <div className="flex gap-1">
            <Button variant="ghost" size="icon">
               <Play className="w-5 h-5 text-primary" />
            </Button>
            <Button variant="ghost" size="icon">
               <Settings className="w-5 h-5" />
            </Button>
         </div>
      </header>

      {/* Bismillah */}
      <div className="py-8 bg-muted/30 flex justify-center items-center">
         <p className="font-arabic text-3xl text-primary/80">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</p>
      </div>

      {/* Verses */}
      <ScrollArea className="flex-1 pb-24">
         <div className="divide-y divide-border/40">
            {surah.verses.map((verse) => (
               <div key={verse.id} className="p-6 hover:bg-muted/10 transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                     <div className="w-8 h-8 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold flex items-center justify-center">
                        {verse.id}
                     </div>
                     <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary"><Share2 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary"><Bookmark className="w-4 h-4" /></Button>
                     </div>
                  </div>
                  
                  <p className="font-arabic text-3xl text-right leading-[2.5] text-foreground mb-6" dir="rtl">
                     {verse.arabic}
                  </p>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                     {verse.translation}
                  </p>
               </div>
            ))}
         </div>
         {/* Footer spacing */}
         <div className="h-20" />
      </ScrollArea>
    </div>
  );
}
