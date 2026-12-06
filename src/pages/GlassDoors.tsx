import React, { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Package, Loader } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";

type DoorType = 'single' | 'double' | 'quarter';

const GlassDoors = () => {
  const [selectedDoorType, setSelectedDoorType] = useState<DoorType>('single');

  // Fetch glass doors from Supabase
  const { data: allProducts = [], isLoading, error } = useQuery({
    queryKey: ['products', 'glass-doors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('category', 'glass-doors')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  // Filter products based on selected door type and available images
  const products = allProducts.filter(product => {
    switch (selectedDoorType) {
      case 'single':
        return product.image_1;
      case 'double':
        return product.image_2;
      case 'quarter':
        return product.image_3;
      default:
        return true;
    }
  });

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary/20 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-lg text-muted-foreground">جاري تحميل الأبواب الزجاجية...</p>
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
    <>
      <Helmet>
        <title>أبواب زجاجية - تيرمينال دور للأبواب المعدنية | Terminal Door</title>
        <meta name="description" content="اكتشف مجموعة الأبواب الزجاجية الأنيقة من تيرمينال دور. أبواب معدنية بزجاج عصرية تضيف لمسة جمالية على منزلك. أفضل أسعار الأبواب الزجاجية في فلسطين." />
        <meta name="keywords" content="أبواب زجاجية, تيرمينال دور, terminal door, أبواب معدنية زجاج, أبواب حديد زجاج, أبواب شفافة, أبواب زجاج دفه, أبواب زجاج دفتين" />
        <meta property="og:title" content="أبواب زجاجية - تيرمينال دور للأبواب المعدنية" />
        <meta property="og:description" content="اكتشف مجموعة الأبواب الزجاجية الأنيقة من تيرمينال دور. أبواب معدنية بزجاج عصرية تضيف لمسة جمالية على منزلك." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://terminaldoor.com/glass-doors" />
        <meta property="og:site_name" content="Terminal Door - تيرمينال دور" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="أبواب زجاجية - تيرمينال دور للأبواب المعدنية" />
        <meta name="twitter:description" content="اكتشف مجموعة الأبواب الزجاجية الأنيقة من تيرمينال دور. أبواب معدنية بزجاج عصرية تضيف لمسة جمالية على منزلك." />
        <link rel="canonical" href="https://terminaldoor.com/glass-doors" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "أبواب زجاجية - تيرمينال دور",
            "description": "مجموعة الأبواب الزجاجية الأنيقة من تيرمينال دور",
            "url": "https://terminaldoor.com/glass-doors",
            "provider": {
              "@type": "Organization",
              "name": "Terminal Door - تيرمينال دور",
              "url": "https://terminaldoor.com"
            }
          })}
        </script>
      </Helmet>
      <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-8 sm:py-12 md:py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2 sm:mb-4">
              أبواب زجاج
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              استكشف مجموعة الأبواب الزجاجية الأنيقة التي تضيف لمسة عصرية على منزلك
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-12">أبواب زجاج</h2>
          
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
          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-6">
              {products.map((product) => (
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
              <p className="text-xl text-muted-foreground">لا توجد أبواب زجاجية متاحة حالياً</p>
              <p className="text-muted-foreground mt-2">تواصل مع الإدارة لإضافة منتجات جديدة</p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
    </>
  );
};

export default GlassDoors;