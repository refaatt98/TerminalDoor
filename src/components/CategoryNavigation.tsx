import { Shield, Flame } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ComponentType } from "react";
import mfr8 from "@/assets/mfr8.png";
import woodDoor from "@/assets/wood-door.svg";

const CategoryNavigation = () => {
  const navigate = useNavigate();
  
  type Category = {
    title: string;
    link: string;
    icon?: ComponentType<{ className?: string }>;
    iconSrc?: string;
  };

  const categories: Category[] = [
    {
      title: "ابواب سادة",
      icon: Shield,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/smooth-door_008898a2.svg",
      link: "/plain-doors"
    },
    {
      title: "ابواب punch (بنش)", 
      icon: Flame,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/formaica-op-door_d12c7d9c.svg",
      link: "/punch-doors"
    },
    {
      title: "ابواب مفرغ ستانليس",
      icon: Flame,
      iconSrc: mfr8,
      link: "/stainless-hollow-doors"
    },
    {
      title: "ابواب زجاج",
      icon: Flame,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/sorag-door_d580f0a3.svg",
      link: "/glass-doors"
    },
    {
      title: "ابواب براويز",
      icon: Shield,
      iconSrc: "https://rb-doors.com/wp-content/themes/rb-doors/dist/images/products-icons/al-deco-doors_443bd2da.svg",
      link: "/frame-doors"
    },
    {
      title: "ابواب شبيه الخشب",
      icon: Shield,
      iconSrc: woodDoor,
      link: "/wood-like-doors"
    },
  ];

  const handleCategoryClick = (link: string) => {
    navigate(link);
  };

  return (
    <div className="bg-white border-b-2 border-black shadow-sm">
      <div className="overflow-x-auto">
        <div className="flex gap-1 min-w-max px-4 py-2 md:py-3">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            const iconSrc = category.iconSrc;
            return (
              <button
                key={index}
                onClick={() => handleCategoryClick(category.link)}
                className="group bg-white border border-black hover:bg-secondary/10 transition-colors duration-200 p-2 md:p-4 text-center min-w-[100px] md:min-w-[160px] flex-shrink-0"
              >
                <div className="flex flex-col items-center justify-center space-y-1 md:space-y-2">
                  {iconSrc ? (
                    <img src={iconSrc} alt="" className="w-6 h-6 md:w-10 md:h-10 object-contain" />
                  ) : (
                    IconComponent ? (
                      <IconComponent className="w-6 h-6 md:w-10 md:h-10 text-primary" />
                    ) : null
                  )}
                  <span className="text-xs md:text-sm font-medium leading-tight">{category.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryNavigation;