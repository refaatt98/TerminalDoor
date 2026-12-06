import React, { useState } from "react";
import { ChevronDown, X, Check, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Product {
  id: string;
  name: string;
  category: string;
  image_1: string;
}

interface RelatedProductsSelectProps {
  products: Product[];
  selectedProducts: string[];
  onProductSelect: (productId: string) => void;
  onProductRemove: (productId: string) => void;
  categories: Array<{ value: string; label: string }>;
}

const RelatedProductsSelect: React.FC<RelatedProductsSelectProps> = ({
  products,
  selectedProducts,
  onProductSelect,
  onProductRemove,
  categories
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProductForPreview, setSelectedProductForPreview] = useState<Product | null>(null);

  const availableProducts = products.filter(product => !selectedProducts.includes(product.id));
  const selectedProductsData = selectedProducts.map(id => products.find(p => p.id === id)).filter(Boolean);

  const getCategoryLabel = (categoryValue: string) => {
    return categories.find(cat => cat.value === categoryValue)?.label || categoryValue;
  };

  return (
    <div className="space-y-4">
      {/* Custom Dropdown Trigger */}
      <div className="relative">
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-12 text-lg border-2 justify-between hover:border-primary/50"
        >
          <span className="text-muted-foreground">اختر منتجات ذات صلة</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </Button>

        {/* Custom Dropdown Content */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 z-50 mt-2 bg-background border-2 border-border rounded-lg shadow-xl max-h-96 overflow-y-auto">
            <div className="p-4">
              <h4 className="text-sm font-semibold text-foreground mb-3 pb-2 border-b">
                المنتجات المتاحة ({availableProducts.length})
              </h4>
              {availableProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-3">
                  {availableProducts.map((product) => (
                    <Card
                      key={product.id}
                      className="hover:bg-accent/50 hover:border-primary/30 transition-all border"
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center gap-4">
                          {/* Larger Product Image */}
                          <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 border-border bg-secondary/20">
                            <img 
                              src={product.image_1} 
                              alt={product.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform"
                              onError={(e) => {
                                e.currentTarget.src = '/placeholder.svg';
                              }}
                            />
                          </div>
                          
                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-foreground text-base mb-1 line-clamp-2">
                              {product.name}
                            </h5>
                            <p className="text-sm text-muted-foreground">
                              {getCategoryLabel(product.category)}
                            </p>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex-shrink-0 flex gap-2">
                            {/* Preview Button */}
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => setSelectedProductForPreview(product)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle className="text-2xl font-bold text-right">
                                    {product.name}
                                  </DialogTitle>
                                  <p className="text-muted-foreground text-right">
                                    {getCategoryLabel(product.category)}
                                  </p>
                                </DialogHeader>
                                
                                <div className="space-y-6">
                                  {/* Main Image */}
                                  <div className="w-full h-96 rounded-lg overflow-hidden border bg-secondary/20 flex items-center justify-center">
                                    <img 
                                      src={product.image_1} 
                                      alt={product.name}
                                      className="max-w-full max-h-full object-contain"
                                      onError={(e) => {
                                        e.currentTarget.src = '/placeholder.svg';
                                      }}
                                    />
                                  </div>
                                  
                                  {/* Action Button */}
                                  <div className="flex justify-center">
                                    <Button
                                      onClick={() => {
                                        onProductSelect(product.id);
                                        setIsOpen(false);
                                      }}
                                      className="w-full max-w-md h-12 text-lg"
                                    >
                                      <Check className="w-5 h-5 ml-2" />
                                      اختيار هذا المنتج
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            
                            {/* Quick Select Button */}
                            <Button
                              type="button"
                              variant="default"
                              size="sm"
                              className="h-8 px-3"
                              onClick={() => {
                                onProductSelect(product.id);
                                setIsOpen(false);
                              }}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-6">
                  لا توجد منتجات متاحة للإضافة
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Selected Products Display */}
      {selectedProductsData.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            المنتجات المختارة ({selectedProductsData.length})
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedProductsData.map((product) => (
              <Card key={product.id} className="border bg-secondary/20">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    {/* Product Image */}
                    <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 border">
                      <img 
                        src={product.image_1} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = '/placeholder.svg';
                        }}
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {getCategoryLabel(product.category)}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-destructive/20 flex-shrink-0"
                      onClick={() => onProductRemove(product.id)}
                    >
                      <X className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RelatedProductsSelect;