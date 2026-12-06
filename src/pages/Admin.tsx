import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { X, Plus, Save, Search, Trash2, Edit, Eye, Package, Settings, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ProjectImagesManager from "@/components/ProjectImagesManager";
import ImageUploadField from "@/components/ImageUploadField";
import RelatedProductsSelect from "@/components/RelatedProductsSelect";

const Admin = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    image_1: "",
    image_2: "",
    image_3: "",
    is_active: true
  });
  
  const [selectedRelatedProducts, setSelectedRelatedProducts] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("add");
  
  // Color management states
  const [colorFormData, setColorFormData] = useState({
    ral_code: "",
    name: "",
    hex_color: "#000000"
  });
  const [isAddingColor, setIsAddingColor] = useState(false);
  const [editingColorId, setEditingColorId] = useState<string | null>(null);
  
  const queryClient = useQueryClient();

  // Fetch all products for management
  const { data: allProducts = [] } = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  // Fetch existing products for related products selection
  const { data: existingProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, category, image_1')
        .eq('is_active', true);
      
      if (error) throw error;
      return data;
    }
  });

  // Fetch colors
  const { data: colors = [] } = useQuery({
    queryKey: ['colors'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('colors')
        .select('*')
        .order('ral_code');
      
      if (error) throw error;
      return data;
    }
  });

  const categories = [
    { value: "plain-doors", label: "ابواب سادة" },
    { value: "punch-doors", label: "ابواب punch (بنش)" },
    { value: "stainless-hollow-doors", label: "ابواب مفرغ ستانليس" },
    { value: "glass-doors", label: "ابواب زجاج" },
    { value: "frame-doors", label: "ابواب براويز" },
    { value: "wood-like-doors", label: "ابواب شبيه الخشب" },
    { value: "fire-doors", label: "ابواب الحريق" },
    { value: "security-doors", label: "ابواب الأمان" }
  ];

  // Remove the handleImageUpload function since we're using URLs now

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isEditing && editingProduct) {
        // Update existing product
        const { error: productError } = await supabase
          .from('products')
          .update({
            name: formData.name,
            description: formData.description,
            category: formData.category,
            image_1: formData.image_1,
            image_2: formData.image_2 || null,
            image_3: formData.image_3 || null,
            is_active: formData.is_active
          })
          .eq('id', editingProduct.id);

        if (productError) throw productError;

        // Delete existing related products
        await supabase
          .from('product_relations')
          .delete()
          .eq('product_id', editingProduct.id);

        // Insert new related products
        if (selectedRelatedProducts.length > 0) {
          const relatedProductsData = selectedRelatedProducts.map(relatedId => ({
            product_id: editingProduct.id,
            related_product_id: relatedId
          }));

          const { error: relationError } = await supabase
            .from('product_relations')
            .insert(relatedProductsData);

          if (relationError) throw relationError;
        }

        toast.success("تم تحديث المنتج بنجاح!");
        setIsEditing(false);
        setEditingProduct(null);
      } else {
        // Insert new product
        const { data: product, error: productError } = await supabase
          .from('products')
          .insert({
            name: formData.name,
            description: formData.description,
            category: formData.category,
            image_1: formData.image_1,
            image_2: formData.image_2 || null,
            image_3: formData.image_3 || null,
            is_active: formData.is_active
          })
          .select()
          .single();

        if (productError) throw productError;

        // Insert related products
        if (selectedRelatedProducts.length > 0) {
          const relatedProductsData = selectedRelatedProducts.map(relatedId => ({
            product_id: product.id,
            related_product_id: relatedId
          }));

          const { error: relationError } = await supabase
            .from('product_relations')
            .insert(relatedProductsData);

          if (relationError) throw relationError;
        }

        toast.success("تم إضافة المنتج بنجاح!");
      }
      
      // Refresh products list
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      
      // Reset form
      setFormData({
        name: "",
        category: "",
        description: "",
        image_1: "",
        image_2: "",
        image_3: "",
        is_active: true
      });
      setSelectedRelatedProducts([]);

    } catch (error) {
      toast.error(`خطأ في ${isEditing ? 'تحديث' : 'إضافة'} المنتج: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeRelatedProduct = (productId: string) => {
    setSelectedRelatedProducts(prev => prev.filter(id => id !== productId));
  };

  const handleEditProduct = async (product: any) => {
    // Fetch related products for this product
    const { data: relatedProducts } = await supabase
      .from('product_relations')
      .select('related_product_id')
      .eq('product_id', product.id);

    setFormData({
      name: product.name,
      category: product.category,
      description: product.description || "",
      image_1: product.image_1,
      image_2: product.image_2 || "",
      image_3: product.image_3 || "",
      is_active: product.is_active
    });
    
    setSelectedRelatedProducts(relatedProducts?.map(rp => rp.related_product_id) || []);
    setEditingProduct(product);
    setIsEditing(true);
    setActiveTab("add"); // Switch to add tab to show the form
  };

  const handleCancelEdit = () => {
    setFormData({
      name: "",
      category: "",
      description: "",
      image_1: "",
      image_2: "",
      image_3: "",
      is_active: true
    });
    setSelectedRelatedProducts([]);
    setEditingProduct(null);
    setIsEditing(false);
  };

  const handleDeleteProduct = async (productId: string) => {
    setIsDeleting(true);
    try {
      // First delete related product relations
      await supabase
        .from('product_relations')
        .delete()
        .or(`product_id.eq.${productId},related_product_id.eq.${productId}`);

      // Then delete the product
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId);

      if (error) throw error;

      toast.success("تم حذف المنتج بنجاح!");
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setDeleteProductId(null);
    } catch (error) {
      toast.error(`خطأ في حذف المنتج: ${error.message}`);
    } finally {
      setIsDeleting(false);
    }
  };

  // Filter products based on search and category
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (category: string) => {
    const categoryNames: Record<string, string> = {
      "plain-doors": "أبواب سادة",
      "punch-doors": "أبواب punch (بنش)",
      "stainless-hollow-doors": "أبواب مفرغ ستانليس",
      "glass-doors": "أبواب زجاج",
      "frame-doors": "أبواب براويز",
      "wood-like-doors": "أبواب شبيه الخشب",
      "fire-doors": "أبواب الحريق",
      "security-doors": "أبواب الأمان"
    };
    return categoryNames[category] || category;
  };

  // Color management functions
  const handleColorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddingColor(true);

    try {
      if (editingColorId) {
        // Update existing color
        const { error } = await supabase
          .from('colors')
          .update({
            ral_code: colorFormData.ral_code,
            name: colorFormData.name,
            hex_color: colorFormData.hex_color
          })
          .eq('id', editingColorId);

        if (error) throw error;
        toast.success("تم تحديث اللون بنجاح!");
        setEditingColorId(null);
      } else {
        // Add new color
        const { error } = await supabase
          .from('colors')
          .insert({
            ral_code: colorFormData.ral_code,
            name: colorFormData.name,
            hex_color: colorFormData.hex_color
          });

        if (error) throw error;
        toast.success("تم إضافة اللون بنجاح!");
      }

      // Reset form
      setColorFormData({
        ral_code: "",
        name: "",
        hex_color: "#000000"
      });
      
      queryClient.invalidateQueries({ queryKey: ['colors'] });
    } catch (error) {
      toast.error(`خطأ في ${editingColorId ? 'تحديث' : 'إضافة'} اللون: ${error.message}`);
    } finally {
      setIsAddingColor(false);
    }
  };

  const handleEditColor = (color: any) => {
    setColorFormData({
      ral_code: color.ral_code,
      name: color.name,
      hex_color: color.hex_color
    });
    setEditingColorId(color.id);
  };

  const handleDeleteColor = async (colorId: string) => {
    try {
      const { error } = await supabase
        .from('colors')
        .delete()
        .eq('id', colorId);

      if (error) throw error;

      toast.success("تم حذف اللون بنجاح!");
      queryClient.invalidateQueries({ queryKey: ['colors'] });
    } catch (error) {
      toast.error(`خطأ في حذف اللون: ${error.message}`);
    }
  };

  const toggleColorStatus = async (colorId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('colors')
        .update({ is_active: !currentStatus })
        .eq('id', colorId);

      if (error) throw error;

      toast.success(`تم ${!currentStatus ? 'تفعيل' : 'إلغاء تفعيل'} اللون بنجاح!`);
      queryClient.invalidateQueries({ queryKey: ['colors'] });
    } catch (error) {
      toast.error(`خطأ في تحديث حالة اللون: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-primary/5 p-4">
      <div className="container mx-auto max-w-7xl">
        <Card className="shadow-2xl border-0 bg-background/95 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-t-lg">
            <CardTitle className="text-3xl font-bold text-center flex items-center justify-center gap-3">
              <Settings className="w-8 h-8" />
              لوحة إدارة المنتجات
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="add" className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  إضافة منتج جديد
                </TabsTrigger>
                <TabsTrigger value="manage" className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  إدارة المنتجات
                </TabsTrigger>
                <TabsTrigger value="colors" className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary rounded-full" />
                  إدارة الألوان
                </TabsTrigger>
                <TabsTrigger value="projects" className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  صور المشاريع
                </TabsTrigger>
              </TabsList>

              <TabsContent value="add">
                <form onSubmit={handleSubmit} className="space-y-8">
              {/* Product Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-lg font-semibold text-foreground">
                  اسم المنتج *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="أدخل اسم المنتج"
                  required
                  className="h-12 text-lg border-2 focus:border-primary"
                />
              </div>

              {/* Category Selection */}
              <div className="space-y-2">
                <Label className="text-lg font-semibold text-foreground">فئة المنتج *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                  required
                >
                  <SelectTrigger className="h-12 text-lg border-2">
                    <SelectValue placeholder="اختر فئة المنتج" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
                  {isEditing && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                  <p className="text-blue-800 font-semibold">
                    جاري تعديل المنتج: {editingProduct?.name}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCancelEdit}
                    className="text-blue-700 border-blue-300 hover:bg-blue-100"
                  >
                    إلغاء التعديل
                  </Button>
                </div>
              )}

              {/* Image Upload Fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Image 1 - Required */}
                <ImageUploadField
                  label="باب دفه"
                  value={formData.image_1}
                  onChange={(value) => setFormData(prev => ({ ...prev, image_1: value }))}
                  required
                  placeholder="https://example.com/image.jpg"
                />

                {/* Image 2 - Optional */}
                <ImageUploadField
                  label="باب دفه و ربع"
                  value={formData.image_2}
                  onChange={(value) => setFormData(prev => ({ ...prev, image_2: value }))}
                  placeholder="https://example.com/image2.jpg (اختياري)"
                />

                {/* Image 3 - Optional */}
                <ImageUploadField
                  label="باب دفتين"
                  value={formData.image_3}
                  onChange={(value) => setFormData(prev => ({ ...prev, image_3: value }))}
                  placeholder="https://example.com/image3.jpg (اختياري)"
                />
              </div>
              

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-lg font-semibold text-foreground">الوصف</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="أدخل وصفاً مختصراً للمنتج (اختياري)"
                  className="min-h-[100px] text-base border-2 focus:border-primary"
                />
              </div>

              {/* Status */}
              <div className="flex items-center gap-3">
                <Label className="text-lg font-semibold text-foreground">حالة المنتج</Label>
                <Switch
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
                />
                <span className="text-sm text-muted-foreground">{formData.is_active ? 'نشط' : 'معطل'}</span>
              </div>

              {/* Related Products */}
              <div className="space-y-4">
                <Label className="text-lg font-semibold text-foreground">المنتجات ذات الصلة</Label>
                <RelatedProductsSelect
                  products={existingProducts}
                  selectedProducts={selectedRelatedProducts}
                  onProductSelect={(productId) => {
                    if (!selectedRelatedProducts.includes(productId)) {
                      setSelectedRelatedProducts(prev => [...prev, productId]);
                    }
                  }}
                  onProductRemove={removeRelatedProduct}
                  categories={categories}
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all"
                >
                  <Save className="w-5 h-5 mr-2" />
                  {isSubmitting ? "جارٍ الحفظ..." : "حفظ المنتج"}
                </Button>
              </div>
                </form>
              </TabsContent>

              <TabsContent value="manage">
                <div className="space-y-6">
                  {/* Search and Filter Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="البحث في المنتجات..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-12 text-lg border-2"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="h-12 text-lg border-2">
                        <SelectValue placeholder="فلترة حسب الفئة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الفئات</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <Card key={product.id} className="overflow-hidden border-2 hover:border-primary/50 transition-all">
                        <div className="aspect-video overflow-hidden">
                          <img 
                            src={product.image_1} 
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-bold text-lg text-foreground line-clamp-1">
                              {product.name}
                            </h3>
                            <Badge variant={product.is_active ? "default" : "secondary"}>
                              {product.is_active ? "نشط" : "معطل"}
                            </Badge>
                          </div>
                          <Badge variant="outline" className="mb-3">
                            {getCategoryName(product.category)}
                          </Badge>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1"
                              onClick={() => window.open(`/${product.category}/${product.id}`, '_blank')}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              عرض
                            </Button>
                            <Button 
                              size="sm" 
                              variant="secondary" 
                              onClick={() => handleEditProduct(product)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  size="sm" 
                                  variant="destructive" 
                                  onClick={() => setDeleteProductId(product.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>تأكيد الحذف</DialogTitle>
                                  <DialogDescription>
                                    هل أنت متأكد من حذف المنتج "{product.name}"؟ لا يمكن التراجع عن هذا الإجراء.
                                  </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                  <Button 
                                    variant="outline" 
                                    onClick={() => setDeleteProductId(null)}
                                  >
                                    إلغاء
                                  </Button>
                                  <Button 
                                    variant="destructive" 
                                    onClick={() => handleDeleteProduct(product.id)}
                                    disabled={isDeleting}
                                  >
                                    {isDeleting ? "جارٍ الحذف..." : "حذف"}
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {filteredProducts.length === 0 && (
                    <div className="text-center py-12">
                      <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-xl text-muted-foreground">
                        {searchQuery || selectedCategory !== "all" 
                          ? "لم يتم العثور على منتجات تطابق البحث" 
                          : "لا توجد منتجات"
                        }
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="colors">
                <div className="space-y-8">
                  {/* Add/Edit Color Form */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-2xl">
                        {editingColorId ? 'تعديل اللون' : 'إضافة لون جديد'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleColorSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="ral_code" className="text-lg font-semibold">
                              رمز RAL *
                            </Label>
                            <Input
                              id="ral_code"
                              value={colorFormData.ral_code}
                              onChange={(e) => setColorFormData(prev => ({ ...prev, ral_code: e.target.value }))}
                              placeholder="RAL 9010"
                              required
                              className="h-12 text-lg"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="color_name" className="text-lg font-semibold">
                              اسم اللون *
                            </Label>
                            <Input
                              id="color_name"
                              value={colorFormData.name}
                              onChange={(e) => setColorFormData(prev => ({ ...prev, name: e.target.value }))}
                              placeholder="أبيض نقي"
                              required
                              className="h-12 text-lg"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="hex_color" className="text-lg font-semibold">
                              اللون الست عشري *
                            </Label>
                            <div className="flex items-center gap-3">
                              <Input
                                type="color"
                                id="hex_color"
                                value={colorFormData.hex_color}
                                onChange={(e) => setColorFormData(prev => ({ ...prev, hex_color: e.target.value }))}
                                className="w-16 h-12 p-1 border-2"
                              />
                              <Input
                                value={colorFormData.hex_color}
                                onChange={(e) => setColorFormData(prev => ({ ...prev, hex_color: e.target.value }))}
                                placeholder="#000000"
                                className="flex-1 h-12 text-lg"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <Button
                            type="submit"
                            disabled={isAddingColor}
                            className="px-8 py-3 text-lg font-semibold"
                          >
                            <Save className="w-5 h-5 mr-2" />
                            {isAddingColor ? "جارٍ الحفظ..." : editingColorId ? "تحديث اللون" : "إضافة اللون"}
                          </Button>
                          
                          {editingColorId && (
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => {
                                setEditingColorId(null);
                                setColorFormData({
                                  ral_code: "",
                                  name: "",
                                  hex_color: "#000000"
                                });
                              }}
                              className="px-8 py-3 text-lg"
                            >
                              إلغاء التعديل
                            </Button>
                          )}
                        </div>
                      </form>
                    </CardContent>
                  </Card>

                  {/* Colors List */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-2xl">الألوان المتاحة</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {colors.map((color) => (
                          <div
                            key={color.id}
                            className="flex items-center gap-4 p-4 border rounded-lg hover:bg-secondary/20 transition-colors"
                          >
                            <div
                              className="w-12 h-12 rounded-lg border-2 border-border"
                              style={{ backgroundColor: color.hex_color }}
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-lg">{color.name}</h3>
                                <Badge variant={color.is_active ? "default" : "secondary"}>
                                  {color.is_active ? "نشط" : "معطل"}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{color.ral_code}</p>
                              <p className="text-xs text-muted-foreground">{color.hex_color}</p>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEditColor(color)}
                                className="w-8 h-8 p-0"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant={color.is_active ? "secondary" : "default"}
                                onClick={() => toggleColorStatus(color.id, color.is_active)}
                                className="w-8 h-8 p-0"
                              >
                                {color.is_active ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteColor(color.id)}
                                className="w-8 h-8 p-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {colors.length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-lg text-muted-foreground">لا توجد ألوان متاحة</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="projects">
                <ProjectImagesManager />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;