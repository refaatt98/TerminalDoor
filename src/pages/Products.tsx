import React, { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Package, Loader } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSearchParams } from "react-router-dom";
import Footer from "@/components/Footer";
import CategoryNavigation from "@/components/CategoryNavigation";
import { Button } from "@/components/ui/button";

type DoorType = 'single' | 'double' | 'quarter';

const Products = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [selectedDoorType, setSelectedDoorType] = useState<DoorType>('single');

  // Fetch all active products from Supabase
  const { data: allProducts = [], isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  // Filter products by category if specified, then by door type based on available images
  const filteredByCategory = categoryFilter 
    ? allProducts.filter(product => product.category === categoryFilter)
    : allProducts;

  const products = filteredByCategory.filter(product => {
    switch (selectedDoorType) {
      case 'single':
        return product.image_1; // Always available
      case 'double':
        return product.image_2;
      case 'quarter':
        return product.image_3;
      default:
        return true;
    }
  });


  // Shuffle products to mix different categories and avoid same category products appearing next to each other
  const shuffleProducts = (productsArray: any[]) => {
    // Group by category first
    const categoryGroups: Record<string, any[]> = {};
    productsArray.forEach(product => {
      if (!categoryGroups[product.category]) {
        categoryGroups[product.category] = [];
      }
      categoryGroups[product.category].push(product);
    });
    
    const categories = Object.keys(categoryGroups);
    const shuffled: any[] = [];
    
    // Interleave products from different categories
    while (categories.length > 0) {
      for (let i = categories.length - 1; i >= 0; i--) {
        if (categoryGroups[categories[i]].length > 0) {
          shuffled.push(categoryGroups[categories[i]].shift());
        } else {
          categories.splice(i, 1); // Remove empty categories
        }
      }
    }
    
    return shuffled;
  };

  const mixedProducts = shuffleProducts(products);

  // Get the appropriate image based on selected door type
  const getProductImage = (product: any) => {
    switch (selectedDoorType) {
      case 'single':
        return product.image_1;
      case 'double':
        return product.image_2;
      case 'quarter':
        return product.image_3;
      default:
        return product.image_1;
    }
  };

  // Get category display name
  const getCategoryDisplayName = (category: string) => {
    const categoryNames: Record<string, string> = {
      "plain-doors": "أبواب سادة",
      "punch-doors": "أبواب بنش", 
      "stainless-hollow-doors": "أبواب مفرغ ستانليس",
      "glass-doors": "أبواب زجاج",
      "frame-doors": "أبواب براويز",
      "wood-like-doors": "أبواب شبيه الخشب",
      "fire-doors": "أبواب الحريق",
      "security-doors": "أبواب الأمان"
    };
    return categoryNames[category] || "جميع المنتجات";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary/20 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-lg text-muted-foreground">جاري تحميل المنتجات...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-secondary/20 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-12 h-12 mx-auto mb-4 text-destructive" />
          <p className="text-lg text-destructive">خطأ في تحميل المنتجات</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Category Navigation directly under header */}
      <CategoryNavigation />
      
      {/* Hero Section */}
      <section className="relative py-8 sm:py-12 md:py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2 sm:mb-4">
              {categoryFilter ? getCategoryDisplayName(categoryFilter) : "كافة أنواع الأبواب"}
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              {categoryFilter 
                ? `استكشف مجموعة ${getCategoryDisplayName(categoryFilter)} عالية الجودة`
                : "استكشف مجموعتنا الكاملة من الأبواب عالية الجودة لجميع الاحتياجات"
              }
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-12">
            {categoryFilter ? getCategoryDisplayName(categoryFilter) : "جميع المنتجات"}
          </h2>
          
          {/* Filter Buttons */}
          <div className="flex justify-center gap-2 sm:gap-4 mb-8 sm:mb-12">
            <Button 
              variant={selectedDoorType === 'single' ? 'default' : 'outline'}
              onClick={() => setSelectedDoorType('single')}
              className="text-xs sm:text-sm px-3 sm:px-6 py-2"
            >
              باب دفه
            </Button>
            <Button 
              variant={selectedDoorType === 'double' ? 'default' : 'outline'}
              onClick={() => setSelectedDoorType('double')}
              className="text-xs sm:text-sm px-3 sm:px-6 py-2"
            >
              باب دفه و ربع
            </Button>
            <Button 
              variant={selectedDoorType === 'quarter' ? 'default' : 'outline'}
              onClick={() => setSelectedDoorType('quarter')}
              className="text-xs sm:text-sm px-3 sm:px-6 py-2"
            >
              باب دفتين
            </Button>
          </div>
          {mixedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-6">
              {mixedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.name}
                  image={getProductImage(product)}
                  category={product.category}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-xl text-muted-foreground">لا توجد منتجات متاحة حالياً</p>
              <p className="text-muted-foreground mt-2">تواصل مع الإدارة لإضافة منتجات جديدة</p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Products;