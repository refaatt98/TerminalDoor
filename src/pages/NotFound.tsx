import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="text-center p-8 rounded-lg bg-background/80 backdrop-blur-sm shadow-xl border">
          <div className="text-8xl mb-6">🚪</div>
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            404
          </h1>
          <p className="text-2xl text-foreground/80 mb-6 font-medium">
            I think you entered wrong Door page
          </p>
          <p className="text-lg text-muted-foreground mb-8">
            The door you're looking for doesn't exist in our building.
          </p>
          <a 
            href="/" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg hover:shadow-xl"
          >
            🏠 Return to Home Door
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
