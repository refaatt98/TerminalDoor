import { ReactNode, useEffect, useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import CategoryNavigation from "@/components/CategoryNavigation";
import terminalDoorLogo from "@/assets/terminal-door-logo-nobg.png";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Show category navigation only on specific category pages
  const categoryPages = [
    "/punch-doors",
    "/plain-doors",
    "/stainless-hollow-doors",
    "/glass-doors",
    "/frame-doors",
    "/wood-like-doors",
  ];

  const showCategoryNav = categoryPages.includes(location.pathname);

  // Scroll to top on route change and handle hash targets
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // Scroll to top when navigating to a new page
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex w-full">
      {/* Backdrop overlay when menu is open */}
      {menuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden" 
          onClick={() => setMenuOpen(false)}
        />
      )}
      
      {/* Mobile Sidebar */}
      {menuOpen && (
        <div 
          className="fixed right-0 top-0 bottom-0 w-64 bg-background shadow-lg z-50 md:hidden"
          style={{
            animation: 'slideInRight 0.3s ease forwards'
          }}
        >
          <AppSidebar onClose={() => setMenuOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col">
        {/* Desktop/Tablet Header */}
        <div className="hidden md:block">
          <Header />
          {showCategoryNav && <CategoryNavigation />}
        </div>

        {/* Mobile header */}
        <div className="md:hidden relative">
          {/* White top bar */}
          <div className="bg-white border-b border-gray-200 px-4 py-3 relative z-10">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4 text-gray-600">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>

          {/* Black header with prominent menu button */}
          <header className={`h-16 bg-black flex items-center justify-between px-4 relative ${menuOpen ? 'static' : 'sticky top-0 z-20'}`}>
            {/* Large, visible hamburger menu button */}
            <Button
              onClick={() => setMenuOpen(!menuOpen)}
              variant="ghost"
              size="lg"
              className="w-12 h-12 p-2 bg-white/10 hover:bg-white/20 border-2 border-white/30 rounded-lg flex items-center justify-center"
              aria-label="القائمة"
            >
              <Menu className="w-8 h-8 text-white stroke-2" />
            </Button>

            {/* Spacer */}
            <div className="flex-1"></div>
          </header>

          {/* Logo on the border between white & black */}
          <div className="absolute left-4 top-[calc(48px)] -translate-y-1/2 z-30">
            <Link to="/">
              <img
                src={terminalDoorLogo}
                alt="Terminal Door Logo"
                className="h-20 w-auto cursor-pointer filter drop-shadow-lg hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {showCategoryNav && <CategoryNavigation />}
        </div>

        {/* Main content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}