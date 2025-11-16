import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navigation from "./components/Navigation";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Classifier from "./pages/Classifier";
import PollutionMap from "./pages/PollutionMap";
import Calculator from "./pages/Calculator";
import Alternatives from "./pages/Alternatives";
import Chatbot from "./pages/Chatbot";
import OceanExplorer from "./pages/OceanExplorer";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="oceanGuardian-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Navigation />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/classifier" element={<Classifier />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="/map" element={<PollutionMap />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/alternatives" element={<Alternatives />} />
            <Route path="/explorer" element={<OceanExplorer />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
