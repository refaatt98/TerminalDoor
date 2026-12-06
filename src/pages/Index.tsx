import Hero from "@/components/Hero";
import ProductCategories from "@/components/ProductCategories";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Structured Data for Website */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Terminal Door",
          "alternateName": "أبواب تيرمينال",
          "url": "https://terminaldoor.com",
          "description": "Leading manufacturer of security doors, multi-lock doors, fire doors, and interior doors in Saudi Arabia",
          "inLanguage": ["ar", "en"],
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://terminaldoor.com/products?search={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        })}
      </script>

      {/* Breadcrumb Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "الرئيسية - Home",
              "item": "https://terminaldoor.com"
            },
            {
              "@type": "ListItem", 
              "position": 2,
              "name": "منتجاتنا - Products",
              "item": "https://terminaldoor.com/products"
            }
          ]
        })}
      </script>

      <Hero />
      <ProductCategories />
      <About />
      <Stats />
      <Features />
      <Footer />
    </div>
  );
};

export default Index;