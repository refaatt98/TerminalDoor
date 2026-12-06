import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero5.png";

const Hero = () => {
  return (
    <main>
      <section id="home" className="relative h-[480px] flex items-start">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        {/* Overlay */}
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center py-8 pt-24 md:pt-40 lg:pt-48">
            {/* Text Section */}
            <div className="text-white text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 leading-relaxed">
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;