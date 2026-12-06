import { FaFacebookF, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo from "@/assets/terminal-door-logo-nobg.png";

const Footer = () => {
  return (
    <footer className="footer-gradient text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Column 1: Brand + Social */}
          <div className="flex flex-col items-start gap-6">
            <div className="flex items-center gap-3">
              <img src={Logo} alt="Terminal Door Logo" className="h-[120px] w-[120px] object-contain" />
              <div className="hidden lg:block text-left">
                <div className="text-xs opacity-70"></div>
                <div className="text-sm font-semibold tracking-wide"></div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/970599222931"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 bg-white rounded-full text-black flex items-center justify-center hover:opacity-80 transition"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@terminal.door"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-8 h-8 bg-white rounded-full text-black flex items-center justify-center hover:opacity-80 transition"
              >
                <FaTiktok className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/terminaldoorps"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 bg-white rounded-full text-black flex items-center justify-center hover:opacity-80 transition"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Terminal Door - Single consolidated section */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider mb-4">Terminal Door</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link
                  to="/company"
                  className="hover:text-primary-glow transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/faq" 
                  className="hover:text-primary-glow transition-colors"
                >
                  FAQ's
                </Link>
              </li>
              <li>
                <Link 
                  to="/Contact" 
                  className="hover:text-primary-glow transition-colors"
                >
                  اتصل بنا
                </Link>
              </li>
              <li>
                <Link 
                  to="/projects" 
                  className="hover:text-primary-glow transition-colors"
                >
                  مشاريعنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider mb-4">منتجاتنا</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <Link 
                  to="/plain-doors" 
                  className="hover:text-primary-glow transition-colors"
                >
                  أبواب سادة
                </Link>
              </li>
              <li>
                <Link 
                  to="/punch-doors" 
                  className="hover:text-primary-glow transition-colors"
                >
                  أبواب بنش
                </Link>
              </li>
              <li>
                <Link 
                  to="/glass-doors" 
                  className="hover:text-primary-glow transition-colors"
                >
                  أبواب زجاج
                </Link>
              </li>
              <li>
                <Link 
                  to="/frame-doors" 
                  className="hover:text-primary-glow transition-colors"
                >
                  أبواب براويز
                </Link>
              </li>
              <li>
                <Link 
                  to="/wood-like-doors" 
                  className="hover:text-primary-glow transition-colors"
                >
                  أبواب شبيه الخشب
                </Link>
              </li>
              <li>
                <Link 
                  to="/stainless-hollow-doors" 
                  className="hover:text-primary-glow transition-colors"
                >
                  أبواب مفرغ ستانليس
                </Link>
              </li>
              <li>
                <Link 
                  to="/products" 
                  className="hover:text-primary-glow transition-colors font-semibold"
                >
                  جميع المنتجات
                </Link>
              </li>
            </ul>
          </div>
        </div>
        {/* Divider line */}
        <div className="h-px w-full mt-8" style={{ backgroundColor: "var(--footer-divider-hex)" }} />
        {/* Bottom bar */}
        <div className="mt-4 text-xs text-left text-white/70">
          © {new Date().getFullYear()} Terminal Door. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;