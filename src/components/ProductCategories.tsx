import { Card, CardContent } from "@/components/ui/card";
import { Shield, Flame } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ComponentType } from "react";
import mfr8 from "@/assets/mfr8.png";
import woodDoor from "@/assets/wood-door.svg";
import manydoor from "@/assets/manydoor.svg";

const ProductCategories = () => {
  const navigate = useNavigate();
  
  type Category = {
    title: string;
    link: string;
    description?: string;
    icon?: ComponentType<{ className?: string }>;
    iconSrc?: string; // SVG/PNG path from /public or imported asset
    iconClass?: string; // Tailwind classes to control icon size e.g. "w-16 h-16"
    boxClass?: string; // Tailwind classes to control the inner box height e.g. "h-56"
  };

  const categories: Category[] = [
    {
      title: "ابواب سادة",
      icon: Shield,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/smooth-door_008898a2.svg", // ضع مسار الأيقونة هنا إن أردت
      description: "أبواب أمنية عالية الجودة بأحدث تقنيات الحماية والأمان",
      link: "/plain-doors"
    },
    {
      title: "ابواب punch (بنش)", 
      icon: Flame,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/formaica-op-door_d12c7d9c.svg",
      description: "أبواب مقاومة للحريق معتمدة دولياً بأعلى معايير السلامة",
      link: "/punch-doors"
    },
    {
      title: "ابواب مفرغ ستانليس",
      icon: Flame,
      iconSrc: mfr8,
      description: "أبواب مقاومة للحريق معتمدة دولياً بأعلى معايير السلامة",
      link: "/stainless-hollow-doors"
    },
    {
      title: "ابواب زجاج",
      icon: Flame,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/sorag-door_d580f0a3.svg",
      description: "أبواب مقاومة للحريق معتمدة دولياً بأعلى معايير السلامة",
      link: "/glass-doors"
    },
    {
      title: "ابواب براويز",
      icon: Shield,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/al-deco-doors_443bd2da.svg",
      description: "أبواب أمنية عالية الجودة بأحدث تقنيات الحماية والأمان",
      link: "/frame-doors"
    },
    {
      title: "ابواب شبيه الخشب",
      icon: Shield,
      iconSrc: woodDoor,
      description: "أبواب أمنية عالية الجودة بأحدث تقنيات الحماية والأمان",
      link: "/wood-like-doors"
    },
  ];

  const handleCategoryClick = (link: string) => {
    navigate(link);
  };

  // Unified fixed size for all cards - more compact on mobile
  const defaultBoxClass = "h-[120px] w-[140px] sm:h-[143px] sm:w-[160px] md:w-[213px]";

  // Unified default icon size for all cards - larger on mobile for better visibility
  const defaultIconClass = "w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20";

  // Featured category (the single card above the grid)
  const featuredCategory: Category = {
    title: "كافة أنواع الأبواب",
    link: "/products",
    // ضع أيقونة صورة إن أردت، أو اتركها لعرض أيقونة Lucide
    icon: Shield,
    iconSrc: manydoor,
  };

  return (
    <section id="products" className="pt-0 pb-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-0">
          <h2 className="text-4xl font-bold text-primary mb-4">

          </h2>
          {/* separator removed */}
        </div>
        
        {/* Featured card */}
        <div className="relative z-12 max-w-6xl mx-auto mb-3 -mt-4 md:-mt-6 flex justify-center">
          <div className="-translate-x-[2px]">
            <Card
              className="relative z-30 inline-block group bg-background text-foreground text-center cursor-pointer transition-colors duration-200 border border-black hover:bg-secondary/10 hover:border-black rounded-none"
              onClick={() => handleCategoryClick(featuredCategory.link)}
            >
              <CardContent className="p-2 sm:p-3">
                <div className={`${defaultBoxClass} flex flex-col items-center justify-between p-2 sm:p-4 border-2 border-black group-hover:border-black group-hover:bg-secondary/5 transition-colors duration-200`}>
                  <h3 className="text-sm sm:text-lg font-bold leading-tight">{featuredCategory.title}</h3>
                  {featuredCategory.iconSrc ? (
                    <img src={featuredCategory.iconSrc} alt="" className={`${featuredCategory.iconClass ?? defaultIconClass} object-contain`} />
                  ) : featuredCategory.icon ? (
                    <featuredCategory.icon className={`${featuredCategory.iconClass ?? defaultIconClass} text-primary`} />
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-1 sm:gap-2 md:gap-3 place-items-center">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              const iconSrc = category.iconSrc;
              const sizeClass = defaultIconClass; // enforce uniform icon size
              // Force same height for all boxes regardless of per-item boxClass
              const boxClass = defaultBoxClass;
              return (
                <Card
                  key={index}
                  className="group bg-background text-foreground text-center cursor-pointer transition-colors duration-200 border border-black hover:bg-secondary/10 hover:border-black rounded-none"
                  onClick={() => handleCategoryClick(category.link)}
                >
                  <CardContent className="p-2 sm:p-3">
                    <div className={`${boxClass} flex flex-col items-center justify-between p-2 sm:p-4 border-2 border-black group-hover:border-black group-hover:bg-secondary/5 transition-colors duration-200`}>
                      <h3 className="text-sm sm:text-lg font-bold leading-tight">{category.title}</h3>
                      {iconSrc ? (
                        <img src={iconSrc} alt="" className={`${sizeClass} object-contain`} />
                      ) : (
                        IconComponent ? (
                          <IconComponent className={`${sizeClass} text-primary`} />
                        ) : null
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;