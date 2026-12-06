import { FaFacebookF, FaWhatsapp, FaTiktok, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Logo from "@/assets/terminal-door-logo-nobg.png";

const Contact = () => {
  return (
    <div className="min-h-screen footer-gradient text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img src={Logo} alt="Terminal Door Logo" className="h-32 w-32 object-contain" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">تواصل معنا</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            نحن هنا لخدمتك في أي وقت. تواصل معنا للحصول على أفضل الأبواب والخدمات
          </p>
        </div>

        {/* Social Media Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">تابعنا على وسائل التواصل</h2>
          <div className="flex justify-center">
            <div className="flex items-start gap-8">
              {/* Icons Column */}
              <div className="flex flex-col gap-4">
                <a
                  href="https://wa.me/970599222931"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-16 h-16 bg-white rounded-full text-green-500 flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                >
                  <FaWhatsapp className="text-2xl" />
                </a>
                <a
                  href="https://www.tiktok.com/@terminal.door"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-16 h-16 bg-white rounded-full text-black flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                >
                  <FaTiktok className="text-2xl" />
                </a>
                <a
                  href="https://www.facebook.com/terminaldoorps"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-16 h-16 bg-white rounded-full text-blue-600 flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300"
                >
                  <FaFacebookF className="text-2xl" />
                </a>
              </div>
              
              {/* Text Column */}
              <div className="flex flex-col gap-4 justify-center h-full pt-2">
                <div className="h-16 flex items-center">
                  <span className="text-xl font-semibold">970599222931+</span>
                </div>
                <div className="h-16 flex items-center">
                  <span className="text-xl font-semibold">terminal.door</span>
                </div>
                <div className="h-16 flex items-center">
                  <span className="text-xl font-semibold">terminaldoorps</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Phone */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center hover:bg-white/15 transition-all duration-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <FaPhone className="text-2xl text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">اتصل بنا</h3>
            <p className="text-lg opacity-90">970599222931+</p>
            <p className="text-lg opacity-90">972568604142+</p>
            <p className="text-lg opacity-90">972593067070+</p>
            <p className="text-lg opacity-90">972566222931+</p>

          </div>

          {/* Email */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center hover:bg-white/15 transition-all duration-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <FaEnvelope className="text-2xl text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">راسلنا</h3>
            <p className="text-lg opacity-90">terminaldoorps@.com</p>
          </div>

          {/* Location */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center hover:bg-white/15 transition-all duration-300">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <FaMapMarkerAlt className="text-2xl text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">موقعنا</h3>
            <p className="text-lg opacity-90">بيتا الحارة الفوقا - نابلس</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;