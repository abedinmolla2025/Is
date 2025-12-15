import { useState } from "react";
import { ArrowLeft, Search, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const NAMES = [
  { id: 1, name: "Muhammad", meaning: "Praiseworthy", gender: "boy", arabic: "محمد" },
  { id: 2, name: "Aisha", meaning: "Living, prosperous", gender: "girl", arabic: "عائشة" },
  { id: 3, name: "Omar", meaning: "Long-lived", gender: "boy", arabic: "عمر" },
  { id: 4, name: "Fatima", meaning: "Captivating", gender: "girl", arabic: "فاطمة" },
  { id: 5, name: "Ali", meaning: "Elevated, sublime", gender: "boy", arabic: "علي" },
  { id: 6, name: "Zainab", meaning: "Fragrant flower", gender: "girl", arabic: "زينب" },
  { id: 7, name: "Ibrahim", meaning: "Father of nations", gender: "boy", arabic: "إبراهيم" },
  { id: 8, name: "Mariam", meaning: "Beloved", gender: "girl", arabic: "مريم" },
  { id: 9, name: "Yusuf", meaning: "God increases", gender: "boy", arabic: "يوسف" },
  { id: 10, name: "Hana", meaning: "Happiness", gender: "girl", arabic: "هناء" },
  { id: 11, name: "Ahmed", meaning: "Highly praised", gender: "boy", arabic: "أحمد" },
  { id: 12, name: "Noor", meaning: "Light", gender: "unisex", arabic: "نور" },
];

export default function Names() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNames = NAMES.filter(n => 
    n.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <header className="bg-white p-4 sticky top-0 z-10 border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5 text-slate-700" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-slate-800">Islamic Names</h1>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Search names..." 
            className="pl-9 bg-slate-100 border-none rounded-xl"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <div className="flex-1 p-4">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 bg-slate-100 p-1 rounded-xl">
            <TabsTrigger value="all" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">All</TabsTrigger>
            <TabsTrigger value="boy" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Boys</TabsTrigger>
            <TabsTrigger value="girl" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Girls</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0 space-y-3">
             {filteredNames.map(item => <NameCard key={item.id} item={item} />)}
          </TabsContent>
          <TabsContent value="boy" className="mt-0 space-y-3">
             {filteredNames.filter(n => n.gender === "boy").map(item => <NameCard key={item.id} item={item} />)}
          </TabsContent>
          <TabsContent value="girl" className="mt-0 space-y-3">
             {filteredNames.filter(n => n.gender === "girl").map(item => <NameCard key={item.id} item={item} />)}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function NameCard({ item }: { item: any }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-50 flex justify-between items-center group hover:shadow-md transition-shadow">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
          {item.gender === "boy" && <span className="w-2 h-2 rounded-full bg-blue-400" />}
          {item.gender === "girl" && <span className="w-2 h-2 rounded-full bg-pink-400" />}
        </div>
        <p className="text-sm text-slate-500">{item.meaning}</p>
      </div>
      <div className="text-right">
        <p className="font-arabic text-xl text-primary">{item.arabic}</p>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 hover:text-red-500 rounded-full -mr-2">
           <Heart className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
