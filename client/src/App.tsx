import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import MobileLayout from "@/components/layout/MobileLayout";
import Home from "@/pages/Home";
import Quran from "@/pages/Quran";
import SurahDetail from "@/pages/SurahDetail";
import Tasbih from "@/pages/Tasbih";
import PrayerTimes from "@/pages/PrayerTimes";
import Qibla from "@/pages/Qibla";
import NotFound from "@/pages/not-found";

import Names from "@/pages/Names";

function Router() {
  return (
    <MobileLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/quran" component={Quran} />
        <Route path="/quran/:id" component={SurahDetail} />
        <Route path="/prayer-times" component={PrayerTimes} />
        <Route path="/qibla" component={Qibla} />
        <Route path="/tracker" component={Tasbih} /> 
        <Route path="/names" component={Names} />
        
        <Route component={NotFound} />
      </Switch>
    </MobileLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
        <Router />
        <Toaster />
    </QueryClientProvider>
  );
}

export default App;
