import { Home, Shield, Flame, Building, Users, MapPin, Phone, Menu, X, Image } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import terminalDoorLogo from "@/assets/terminal-door-logo.png";

const mainNavItems = [
  { title: "الرئيسية", url: "/", icon: Home },
  { title: "من نحن", url: "/company", icon: MapPin },
  { title: "المشاريع", url: "/projects", icon: Building },
  { title: "اتصل بنا", url: "/contact", icon: Phone },
];

const productItems = [
  { title: "الأبواب السادة", url: "/plain-doors", icon: Building },
  { title: "أبواب البانش", url: "/punch-doors", icon: Building },
  { title: "الأبواب الستانلس المفرغة", url: "/stainless-hollow-doors", icon: Building },
  { title: "الأبواب الزجاجية", url: "/glass-doors", icon: Building },
  { title: "أبواب الإطار", url: "/frame-doors", icon: Building },
  { title: "الأبواب الشبه خشبية", url: "/wood-like-doors", icon: Building },
];

interface AppSidebarProps {
  onClose?: () => void;
}

export function AppSidebar({ onClose }: AppSidebarProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === "/") {
      return currentPath === path;
    }
    return currentPath.startsWith(path) || location.hash === path.replace("/", "");
  };

  const getNavCls = (path: string) =>
    isActive(path) 
      ? "bg-blue-50 text-blue-600 font-medium border-r-4 border-blue-600" 
      : "hover:bg-gray-50 hover:text-gray-900";

  return (
    <div className="w-full h-screen bg-white flex flex-col">
      {/* Header with close button */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <NavLink to="/">
            <img 
              src={terminalDoorLogo} 
              alt="Terminal Door Logo" 
              className="w-10 h-10 object-contain cursor-pointer hover:opacity-80 transition-opacity"
            />
          </NavLink>
          <div className="text-right">
            <h1 className="text-lg font-bold text-gray-900">Terminal Door</h1>
            <p className="text-xs text-gray-600">ابواب الملتي لوك</p>
          </div>
        </div>
        
        {onClose && (
          <button 
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-md flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto pb-20">
        {/* Main Navigation */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-right text-gray-900">القائمة الرئيسية</h2>
          <nav className="space-y-2">
            {mainNavItems.map((item) => (
              <NavLink 
                key={item.title}
                to={item.url} 
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 w-full ${getNavCls(item.url)}`}
                onClick={() => onClose?.()}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-base">{item.title}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Products Navigation */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-right text-gray-900">المنتجات</h2>
          <nav className="space-y-2">
            {productItems.map((item) => (
              <NavLink 
                key={item.title}
                to={item.url} 
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 w-full ${getNavCls(item.url)}`}
                onClick={() => onClose?.()}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-base">{item.title}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Contact Info Section */}
        <div className="mt-auto pt-8 border-t border-gray-200">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2 text-right">تواصل معنا</h3>
            <div className="space-y-2 text-sm text-gray-600 text-right">
              <div className="flex items-center justify-end gap-2">
                <span>970599222931+</span>
                <Phone className="w-4 h-4" />
              </div>
              <div>terminaldoorps@gmail.com</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}