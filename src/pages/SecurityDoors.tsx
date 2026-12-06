import React from "react";
import ProductCard from "@/components/ProductCard";
import { Package, Loader } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Footer from "@/components/Footer";

const SecurityDoors = () => {
  // Fetch security doors from Supabase
  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ['products', 'security-doors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('category', 'security-doors')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary/20 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-lg text-muted-foreground">جاري تحميل أبواب الأمان...</p>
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
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              أبواب الأمان
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              استكشف مجموعة أبواب الأمان المقاومة للكسر والمصممة لحماية منزلك وعائلتك
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-2 sm:px-4">
          <h2 className="text-3xl font-bold text-center mb-12">أبواب الأمان</h2>
          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.name}
                  image={product.image_1}
                  category={product.category}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-xl text-muted-foreground">لا توجد أبواب أمان متاحة حالياً</p>
              <p className="text-muted-foreground mt-2">تواصل مع الإدارة لإضافة منتجات جديدة</p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default SecurityDoors;