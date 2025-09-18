import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Features from "./pages/Features";
import TouristRegister from "./pages/tourist/TouristRegister";
import TouristLogin from "./pages/tourist/TouristLogin";
import TouristDashboard from "./pages/tourist/TouristDashboard";
import PoliceLogin from "./pages/police/PoliceLogin";
import PoliceDashboard from "./pages/police/PoliceDashboard";
import TourismLogin from "./pages/tourism/TourismLogin";
import TourismDashboard from "./pages/tourism/TourismDashboard";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/tourist/register" element={<TouristRegister />} />
          <Route path="/tourist/login" element={<TouristLogin />} />
          <Route path="/tourist/dashboard" element={<TouristDashboard />} />
          <Route path="/police/login" element={<PoliceLogin />} />
          <Route path="/police/dashboard" element={<PoliceDashboard />} />
          <Route path="/tourism/login" element={<TourismLogin />} />
          <Route path="/tourism/dashboard" element={<TourismDashboard />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
