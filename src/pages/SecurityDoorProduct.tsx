import { useState } from "react";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import securityDoor from "@/assets/security-door.jpg";
import securityDoorSingle from "@/assets/security-door-single.jpg";
import securityDoorSidePanel from "@/assets/security-door-side-panel.jpg";
import securityDoorDouble from "@/assets/security-door-double.jpg";
import { ArrowRight, Shield, Lock, Eye, Star, Check } from "lucide-react";

const SecurityDoorProduct = () => {
  const [selectedDoorType, setSelectedDoorType] = useState("single");
  const [selectedImage, setSelectedImage] = useState(securityDoorSingle);
  const [selectedColor, setSelectedColor] = useState("#1a1a1a");
  const [isImageTransitioning, setIsImageTransitioning] = useState(false);

  const doorTypes = [
    {
      id: "single",
      name: "باب واحد",
      image: securityDoorSingle
    },
    {
      id: "side-panel", 
      name: "باب مع لوحة جانبية",
      image: securityDoorSidePanel
    },
    {
      id: "double",
      name: "باب مزدوج", 
      image: securityDoorDouble
    }
  ];

  const handleDoorTypeChange = (type: string) => {
    setIsImageTransitioning(true);
    setSelectedDoorType(type);
    
    // Smooth transition delay
    setTimeout(() => {
      const selectedDoor = doorTypes.find(door => door.id === type);
      if (selectedDoor) {
        setSelectedImage(selectedDoor.image);
      }
      setIsImageTransitioning(false);
    }, 150);
  };

  const colorOptions = [
    { code: "9005D", color: "#1a1a1a", name: "أسود إضافي" },
    { code: "7021D", color: "#2d2d2d", name: "رمادي أنثراسيت" },
    { code: "RB09", color: "#8B4513", name: "بني" },
    { code: "3104D", color: "#8B0000", name: "أحمر داكن" },
    { code: "2030D", color: "#FF8C00", name: "برتقالي" },
    { code: "6218D", color: "#228B22", name: "أخضر" },
    { code: "7126D", color: "#4682B4", name: "أزرق فولاذي" },
    { code: "0097D", color: "#000080", name: "أزرق داكن" },
    { code: "5103D", color: "#800080", name: "بنفسجي" },
    { code: "7110D", color: "#696969", name: "رمادي" },
    { code: "0098D", color: "#87CEEB", name: "أزرق سماوي" },
    { code: "7332D", color: "#708090", name: "رمادي فاتح" },
    { code: "9001D", color: "#F5F5DC", name: "بيج" },
    { code: "9010T", color: "#FFFFFF", name: "أبيض" },
    { code: "6692D", color: "#F0F0F0", name: "أبيض كسر" },
    { code: "9940D", color: "#2F4F4F", name: "رمادي داكن" },
    { code: "9018D", color: "#DCDCDC", name: "فضي" }
  ];

  const features = [
    "صفائح فولاذية مدرعة بسماكة 3mm",
    "أقفال بيومترية متطورة",
    "نظام إنذار ذكي مدمج",
    "مقاومة للحريق لمدة 120 دقيقة",
    "عزل صوتي عالي الجودة",
    "ضمان 10 سنوات شامل"
  ];

  return (
    <div className="min-h-screen bg-background">
      
      <main className="pt-8">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <a href="/" className="hover:text-primary">الرئيسية</a>
            <ArrowRight className="w-4 h-4" />
            <a href="/security-doors" className="hover:text-primary">أبواب الأمان والحماية</a>
            <ArrowRight className="w-4 h-4" />
            <span className="text-foreground">أبواب الحريق السكسيه</span>
          </nav>
        </div>

        {/* Product Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-lg">
                <div 
                  className={`w-full h-96 bg-cover bg-center bg-no-repeat transition-all duration-500 transform ${
                    isImageTransitioning ? 'scale-105 opacity-50' : 'scale-100 opacity-100'
                  }`}
                  style={{ backgroundImage: `url(${selectedImage})` }}
                />
                
                {/* Loading overlay during transition */}
                {isImageTransitioning && (
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
              
              {/* Door Type Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">اختر نوع الباب:</h3>
                <div className="grid grid-cols-3 gap-3">
                  {doorTypes.map((door) => (
                    <Button
                      key={door.id}
                      variant={selectedDoorType === door.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleDoorTypeChange(door.id)}
                      className={`text-xs p-3 h-auto transition-all duration-300 ${
                        selectedDoorType === door.id 
                          ? 'scale-105 shadow-lg' 
                          : 'hover:scale-102 hover:shadow-md'
                      }`}
                      disabled={isImageTransitioning}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <div 
                          className="w-12 h-8 bg-cover bg-center rounded border-2 border-current opacity-60"
                          style={{ backgroundImage: `url(${door.image})` }}
                        />
                        <span>{door.name}</span>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="mb-3">أبواب الأمان العالي</Badge>
                <h1 className="text-3xl font-bold text-primary mb-2">أبواب الحريق السكسيه</h1>
                <p className="text-muted-foreground mb-4">سلسلة الأمان المتقدم</p>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(128 تقييم)</span>
                </div>
              </div>

              <Separator />

              {/* Features */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">المميزات الرئيسية:</h3>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Security Features */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">حماية A+</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <Lock className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">قفل ذكي</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <Eye className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">مراقبة 24/7</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button size="lg" className="w-full">
                  طلب الآن
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  إضافة إلى المفضلة
                </Button>
              </div>

              {/* Contact Info */}
              <div className="bg-secondary/30 rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">للاستفسارات والطلبات:</p>
                <p className="font-medium text-primary">970599222931+</p>
              </div>
            </div>
          </div>
        </section>

        {/* Color Selection Section */}
        <section className="bg-gradient-to-r from-background to-secondary/20 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Color Preview */}
                <div className="space-y-6">
                  <div 
                    className="w-full h-80 rounded-2xl transition-all duration-500 shadow-2xl relative overflow-hidden"
                    style={{ backgroundColor: selectedColor }}
                  >
                     <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                     <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
                       <p className="text-white/80 text-sm">
                         {colorOptions.find(c => c.color === selectedColor)?.code}
                       </p>
                       <p className="text-white font-semibold">
                         {colorOptions.find(c => c.color === selectedColor)?.name || "اللون المحدد"}
                       </p>
                     </div>
                   </div>
                  <p className="text-center text-muted-foreground">معاينة لون الباب المحدد</p>
                </div>

                {/* Color Options */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-primary mb-4">تخصيص لون الباب</h2>
                    <div className="w-24 h-1 bg-primary mb-6"></div>
                    <p className="text-muted-foreground mb-6">
                      اختر لون بابك من مجموعة ألوان RAL المتنوعة لتتناسب مع ديكور منزلك
                    </p>
                  </div>

                  <div className="grid grid-cols-5 gap-3">
                    {colorOptions.map((colorOption) => (
                      <button
                        key={colorOption.code}
                        onClick={() => setSelectedColor(colorOption.color)}
                        className={`
                          relative aspect-square rounded-lg transition-all duration-300 group
                          ${selectedColor === colorOption.color 
                            ? 'ring-4 ring-primary ring-offset-2 scale-110' 
                            : 'hover:scale-105 hover:ring-2 hover:ring-primary/50'
                          }
                        `}
                        style={{ backgroundColor: colorOption.color }}
                        title={`${colorOption.name} - ${colorOption.code}`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                        <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black text-white px-2 py-1 rounded whitespace-nowrap z-10">
                          {colorOption.code}
                        </span>
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-8 p-4 bg-primary/5 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>ملاحظة:</strong> الألوان المعروضة تقريبية. للحصول على اللون الدقيق، يرجى زيارة المعرض أو طلب عينة.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Color Customization - Full Width Section */}
        <section className="w-full border-2 border-gray-300 rounded-lg overflow-hidden">
          <div 
            className="space-y-6 p-8 transition-all duration-500 ease-in-out min-h-[400px]"
            style={{ backgroundColor: selectedColor || colorOptions[0]?.color || "#1a1a1a" }}
          >
            <div className="container mx-auto px-4">
              <div>
                <p className="text-black/90 mb-12 text-xl font-medium leading-relaxed">
                  كتالوج ألوان RAL
                </p>
              </div>

              {/* Color Grid - Horizontal Layout */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-black mb-6">اختر اللون المناسب:</h3>
                <div className="grid grid-cols-3 gap-4 max-w-lg">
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

        {/* You May Also Like Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6 text-center">قد يعجبك أيضاً</h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Product 1 */}
                <div className="bg-white rounded-lg p-6 text-center group cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <h3 className="text-lg font-medium mb-4 text-gray-800">باب الأمان الكلاسيكي</h3>
                  <div className="mb-6 relative">
                    <img src={securityDoor} alt="باب أمان كلاسيكي" className="w-full h-48 object-cover rounded" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded"></div>
                  </div>
                  <button className="bg-amber-200 hover:bg-amber-300 text-gray-800 px-6 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    More Details
                  </button>
                </div>

                {/* Product 2 */}
                <div className="bg-white rounded-lg p-6 text-center group cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <h3 className="text-lg font-medium mb-4 text-gray-800">باب الحماية الذكي</h3>
                  <div className="mb-6 relative">
                    <img src={securityDoor} alt="باب حماية ذكي" className="w-full h-48 object-cover rounded" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded"></div>
                  </div>
                  <button className="bg-amber-200 hover:bg-amber-300 text-gray-800 px-6 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    More Details
                  </button>
                </div>

                {/* Product 3 */}
                <div className="bg-white rounded-lg p-6 text-center group cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <h3 className="text-lg font-medium mb-4 text-gray-800">باب مقاوم للحريق</h3>
                  <div className="mb-6 relative">
                    <img src={securityDoor} alt="باب مقاوم للحريق" className="w-full h-48 object-cover rounded" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded"></div>
                  </div>
                  <button className="bg-amber-200 hover:bg-amber-300 text-gray-800 px-6 py-2 rounded text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    More Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SecurityDoorProduct;