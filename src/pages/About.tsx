import React from "react";
import AboutSection from "@/components/About";
import Footer from "@/components/Footer";

const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AboutSection />
      <Footer />
    </main>
  );
};

export default AboutPage;
