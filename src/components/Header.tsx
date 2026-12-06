import { Button } from "@/components/ui/button";
import { Menu, Phone, Mail, Search } from "lucide-react";
import { Link } from "react-router-dom";
import terminalDoorLogo from "@/assets/terminal-door-logo-nobg.png";

const Header = () => {

  return (
    <header className="sticky top-0 z-50 shadow-elegant">
      {/* Top Bar - white with larger height and bottom border */}
      <div className="w-full bg-white border-b-2 border-border py-6">
        <div className="container mx-auto px-4">
        </div>
      </div>

      {/* Main Navigation - green bar, thicker, with bottom border */}
      <div className="w-full bg-[#000000] relative overflow-visible border-b-2 border-white/10">
        {/* Overlapping Logo positioned at the seam between bars */}
        <Link to="/" className="absolute left-4 -top-12 sm:-top-16 md:-top-14 z-20">
          <img
            src={terminalDoorLogo}
            alt="Logo"
            loading="eager"
            decoding="async"
            className="h-12 sm:h-16 md:h-32 w-auto cursor-pointer hover:opacity-80 transition-opacity"
          />
        </Link>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-start py-4">
            {/* padding-left so links don't underlap the logo */}
            <nav className="hidden sm:flex items-center gap-5 sm:gap-6 text-sm sm:text-sm md:text-base pl-24 sm:pl-28 md:pl-32">
              <Link to="/" className="text-white hover:text-white/80 transition-colors">الرئيسية</Link>
              <a href="/company" className="text-white hover:text-white/80 transition-colors">من نحن</a>
                <div className="relative group">
                  <span className="text-white hover:text-white/80 transition-colors cursor-pointer">المنتجات</span>
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-sm border border-white/20 rounded-lg shadow-glow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="p-4 space-y-2">
                      <Link to="/plain-doors" className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors">الأبواب السادة</Link>
                      <Link to="/punch-doors" className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors">أبواب البانش</Link>
                      <Link to="/stainless-hollow-doors" className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors">الأبواب الستانلس المفرغة</Link>
                      <Link to="/glass-doors" className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors">الأبواب الزجاجية</Link>
                      <Link to="/frame-doors" className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors">أبواب الإطار</Link>
                      <Link to="/wood-like-doors" className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors">الأبواب الشبه خشبية</Link>
                    </div>
                  </div>
                </div>
              <Link to="/projects" className="text-white hover:text-white/80 transition-colors">المشاريع</Link>
              <Link to="/contact" className="text-white hover:text-white/80 transition-colors">اتصل بنا</Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;