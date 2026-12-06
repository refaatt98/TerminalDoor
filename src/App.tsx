import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import useSearchEngineRedirect from "@/hooks/useSearchEngineRedirect";
import Index from "./pages/Index";
import About from "./pages/About";
import RenaissanceFireDoors from "./pages/RenaissanceFireDoors";
import NotFound from "./pages/NotFound";
import ProductDetail from "./pages/ProductDetail";
import Products from "./pages/Products";
import Admin from "./pages/Admin";
import PlainDoors from "./pages/PlainDoors";
import PunchDoors from "./pages/PunchDoors";
import StainlessHollowDoors from "./pages/StainlessHollowDoors";
import GlassDoors from "./pages/GlassDoors";
import FrameDoors from "./pages/FrameDoors";
import WoodLikeDoors from "./pages/WoodLikeDoors";
import FireDoors from "./pages/FireDoors";
import SecurityDoors from "./pages/SecurityDoors";
import FAQ from "./pages/FAQ";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Company from "./pages/company";

const queryClient = new QueryClient();

const AppContent = () => {
  useSearchEngineRedirect();
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/plain-doors" element={<PlainDoors />} />
        <Route path="/punch-doors" element={<PunchDoors />} />
        <Route path="/stainless-hollow-doors" element={<StainlessHollowDoors />} />
        <Route path="/glass-doors" element={<GlassDoors />} />
        <Route path="/frame-doors" element={<FrameDoors />} />
        <Route path="/wood-like-doors" element={<WoodLikeDoors />} />
        <Route path="/fire-doors" element={<FireDoors />} />
        <Route path="/security-doors" element={<SecurityDoors />} />
        <Route path="/security-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/plain-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/punch-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/stainless-hollow-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/glass-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/frame-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/wood-like-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/fire-doors/:productSlug" element={<ProductDetail />} />
        <Route path="/fire-doors/renaissance" element={<RenaissanceFireDoors />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/company" element={<Company />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;