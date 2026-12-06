import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Shield, Star, Check, Loader, Package } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

const ProductDetail = () => {
  const { category, productSlug } = useParams();
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  // Fetch colors from database
  const { data: colorOptions = [] } = useQuery({
    queryKey: ['colors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('colors')
        .select('*')
        .eq('is_active', true)
        .order('ral_code');
      
      if (error) throw error;
      return data.map(color => ({
        code: color.ral_code,
        name: color.name,
        color: color.hex_color
      }));
    }
  });

  // Helper function to get the selected color name
  const getSelectedColorName = () => {
    const selectedColorOption = colorOptions.find(option => option.color === selectedColor);
    return selectedColorOption ? selectedColorOption.name : (colorOptions[0]?.name || 'لون افتراضي');
  };

  // Set default color when colors load
  useEffect(() => {
    if (colorOptions.length > 0 && !selectedColor) {
      setSelectedColor(colorOptions[0].color);
    }
  }, [colorOptions]);

  // Fetch product data from Supabase
  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', productSlug],
    queryFn: async () => {
      if (!productSlug) throw new Error('Product ID is required');
      
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productSlug)
        .eq('is_active', true)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!productSlug
  });

  // Fetch related products
  const { data: relatedProducts = [] } = useQuery({
    queryKey: ['relatedProducts', productSlug],
    queryFn: async () => {
      if (!productSlug) return [];
      
      const { data: relations, error: relationsError } = await supabase
        .from('product_relations')
        .select('related_product_id')
        .eq('product_id', productSlug);
      
      if (relationsError || !relations.length) {
        // If no related products, get products from the same category
        const { data: categoryProducts, error: categoryError } = await supabase
          .from('products')
          .select('*')
          .eq('category', product?.category)
          .neq('id', productSlug)
          .eq('is_active', true)
          .limit(4);
        
        if (categoryError) throw categoryError;
        return categoryProducts;
      }
      
      const relatedIds = relations.map(rel => rel.related_product_id);
      const { data: relatedData, error: relatedError } = await supabase
        .from('products')
        .select('*')
        .in('id', relatedIds)
        .eq('is_active', true);
      
      if (relatedError) throw relatedError;
      return relatedData;
    },
    enabled: !!product
  });

  // Set initial image when product loads
  useEffect(() => {
    if (product?.image_1) {
      setSelectedImage(product.image_1);
    }
  }, [product]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productSlug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-lg text-muted-foreground">جاري تحميل المنتج...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 mx-auto mb-4 text-destructive" />
          <h1 className="text-2xl font-bold text-destructive mb-2">المنتج غير موجود</h1>
          <p className="text-muted-foreground mb-6">لم نتمكن من العثور على المنتج المطلوب</p>
          <Button asChild>
            <Link to="/products">العودة إلى المنتجات</Link>
          </Button>
        </div>
      </div>
    );
  }

  const availableImages = [
    product.image_1,
    product.image_2,
    product.image_3
  ].filter(Boolean);

  const getCategoryName = (category: string) => {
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
    return categoryNames[category] || category;
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground px-2 sm:px-0">
            <Link to="/" className="hover:text-primary">الرئيسية</Link>
            <ArrowRight className="w-4 h-4" />
            <Link to="/products" className="hover:text-primary">المنتجات</Link>
            <ArrowRight className="w-4 h-4" />
          </nav>
        </div>

        {/* Product Section */}
        <section className="container mx-auto px-2 sm:px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 lg:gap-12">
            {/* Product Images */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 p-4 sm:p-6 md:p-8">
                <div className="w-full h-[55vh] sm:h-[60vh] md:h-[600px] rounded-xl">
                  <img
                    src={selectedImage} 
                    alt={product.name}
                    className="w-full h-full object-contain rounded-xl transition-all duration-500 ease-in-out"
                  />
                </div>
              </div>
              
              {/* Image Thumbnails */}
              {availableImages.length > 1 && (
                <div className="flex gap-3 sm:gap-4">
                  {availableImages.map((image, index) => {
                    const imageLabels = ["باب دفه", "باب دفه و ربع", "باب دفتين"];
                    return (
                      <div key={index} className="text-center">
                        <button
                          onClick={() => setSelectedImage(image)}
                          className={`w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImage === image 
                              ? 'border-primary shadow-lg scale-105' 
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <img 
                            src={image} 
                            alt={`${product.name} - ${imageLabels[index]}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                        <p className="text-sm font-bold text-muted-foreground mt-3 text-center">
                          {imageLabels[index]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="mb-4 text-base px-4 py-2 font-bold">
                  {getCategoryName(product.category)}
                </Badge>
              </div>

              <Separator />

              {/* Features */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">المميزات الرئيسية:</h3>
                <div className="space-y-4">
                  {[
                    "جودة عالية في التصنيع والمواد",
                    "تصميم عصري وأنيق",
                    "مقاومة للعوامل الجوية",
                    "سهولة في التركيب والصيانة",
                    "ضمان شامل طويل المدى"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <Check className="w-6 h-6 text-primary flex-shrink-0" />
                      <span className="text-lg font-semibold">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Security Features */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">جودة مضمونة</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <Star className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">تصميم راقي</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <Check className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">متانة عالية</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-secondary/30 rounded-lg p-6 text-center">
                <p className="text-lg text-muted-foreground mb-3 font-medium">للاستفسارات والطلبات:</p>
                <p className="font-bold text-primary text-2xl">970599222931+</p>
              </div>
            </div>
          </div>
        </section>

        {/* Color Customization - Full Width Section */}
        <section className="w-full border-2 border-gray-300 rounded-lg overflow-hidden">
          <div 
            className="space-y-6 p-4 sm:p-6 md:p-8 transition-all duration-500 ease-in-out min-h-[280px] sm:min-h-[360px] md:min-h-[400px]"
            style={{ backgroundColor: selectedColor || colorOptions[0]?.color || "#8B2A33" }}
          >
            <div className="container mx-auto px-2 sm:px-4">
              <div className="text-center">
                <p className="text-primary mb-12 text-xl font-medium leading-relaxed text-center">
                  كتالوج ألوان RAL
                </p>
              </div>

              {/* Color Grid - Horizontal Layout */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-primary mb-6">اختر اللون المناسب:</h3>
                <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-full sm:max-w-lg">
                  {colorOptions.map((colorOption) => (
                    <button
                      key={colorOption.code}
                      onClick={() => setSelectedColor(colorOption.color)}
                      className={`
                        w-32 h-16 rounded-lg border-2 transition-all duration-300 relative group flex items-center justify-center shadow-md
                        ${selectedColor === colorOption.color 
                          ? 'border-black shadow-lg ring-2 ring-black/40 scale-105' 
                          : 'border-gray-400 hover:border-gray-600 hover:shadow-lg'
                        }
                      `}
                      style={{ backgroundColor: colorOption.color }}
                    >
                      <span className="text-xs font-bold text-center px-1 text-white bg-black/30 rounded-sm py-0.5">
                        {colorOption.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="container mx-auto px-2 sm:px-4 py-16 border-t">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-12 md:mb-16">منتجات ذات صلة</h2>
            <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  id={relatedProduct.id}
                  title={relatedProduct.name}
                  image={relatedProduct.image_1}
                  category={relatedProduct.category}
                />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;