import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  id: string;
  title: string;
  image: string;
  category: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, image, category, title }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/${category}/${id}`);
  };

  return (
    <div className="group h-full w-full max-w-[180px] sm:max-w-[200px] md:max-w-[228px] mx-auto">
      <Card 
        className="h-[280px] sm:h-[320px] md:h-[360px] flex flex-col border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-background cursor-pointer"
        onClick={handleCardClick}
      >
        <div className="h-[220px] sm:h-[260px] md:h-[290px] overflow-hidden flex-shrink-0">
        <img 
          src={image} 
          alt={title || "صورة المنتج"}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        </div>
        <CardContent className="p-2 sm:p-3 md:p-4 flex flex-col flex-1">
          <div className="mt-auto flex-shrink-0">
            <Button 
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-1.5 sm:py-2 text-xs sm:text-sm transition-all hover:shadow-md"
            >
              المزيد من التفاصيل
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductCard;