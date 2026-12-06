import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import fireDoor from "@/assets/fire-door.jpg";
import { ArrowRight, Shield, Lock, Settings, Flame, CheckCircle } from "lucide-react";
import { useState } from "react";

const RenaissanceFireDoors = () => {
  const [activeTab, setActiveTab] = useState("single");

  const doorTypes = {
    single: "باب واحد",
    sidePanel: "باب مع لوحة جانبية", 
    double: "باب مزدوج"
  };

  return (
    <div className="min-h-screen bg-background">
      
      <main className="pt-8">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <a href="/" className="hover:text-primary">الرئيسية</a>
            <ArrowRight className="w-4 h-4" />
            <a href="/fire-doors" className="hover:text-primary">أبواب الحريق المدخلية</a>
            <ArrowRight className="w-4 h-4" />
            <span className="text-foreground">أبواب الحريق رينيسانس</span>
          </nav>
        </div>

        {/* Product Header */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <Badge className="mb-4 bg-primary text-white">سلسلة 414</Badge>
                <h1 className="text-4xl font-bold text-primary mb-4">أبواب الحريق رينيسانس</h1>
                <div className="w-24 h-1 bg-primary mb-6"></div>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                سلسلة 414 مصممة لتلبي أو تتجاوز متطلبات قانون البناء وهي باب فولاذي معتمد UL لمدة 90 دقيقة مقاوم للحريق وفقاً لـ UL 10C NFPA 252
              </p>

              {/* Door Type Tabs */}
              <div className="space-y-4">
                <div className="flex gap-2 border-b border-border">
                  {Object.entries(doorTypes).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`px-4 py-2 text-sm font-medium transition-colors ${
                        activeTab === key
                          ? "text-primary border-b-2 border-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                
                <div className="bg-secondary/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>النوع المحدد:</strong> {doorTypes[activeTab as keyof typeof doorTypes]}
                  </p>
                </div>
              </div>
            </div>

            {/* Product Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/5 to-primary-glow/5 rounded-2xl p-8">
                <div 
                  className="w-full h-96 bg-cover bg-center bg-no-repeat rounded-xl shadow-elegant"
                  style={{ backgroundImage: `url(${fireDoor})` }}
                />
                
                <div className="mt-6 text-center">
                  <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                    <div className="bg-green-100 text-green-800 rounded-lg p-2 flex items-center justify-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      <span>معتمد UL</span>
                    </div>
                    <div className="bg-red-100 text-red-800 rounded-lg p-2 flex items-center justify-center gap-1">
                      <Flame className="w-3 h-3" />
                      <span>90 دقيقة</span>
                    </div>
                    <div className="bg-blue-100 text-blue-800 rounded-lg p-2 flex items-center justify-center gap-1">
                      <Shield className="w-3 h-3" />
                      <span>حماية فائقة</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">
                    الصورة للتوضيح فقط. السعر النهائي للباب سيتم تحديده بناءً على الأبعاد والمواصفات النهائية للطلب والأبعاد النهائية. اللون والشبكة وحجم الباب يختلف
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="bg-secondary/20 py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Technical Specs */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <Settings className="w-6 h-6" />
                    المواصفات التقنية
                  </h2>
                  <div className="w-16 h-0.5 bg-primary mb-6"></div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">الوصف العام</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• صفيحة فولاذية مجلفنة بسماكة TWO 19 gauge</li>
                    <li>• تعزيز شريط فولاذي داخلي للأمان الأمثل</li>
                    <li>• عزل معدني عالي الكثافة مزدوج الطبقات</li>
                    <li>• ورقة باب بسماكة 2.3 بوصة</li>
                    <li>• ورقة باب UL 132 IBS</li>
                    <li>• ورقة باب محفورة للحماية الصوتية والأمنية الإضافية</li>
                    <li>• مواد مختومة ومدمجة على طول ثلاث جهات</li>
                    <li>• شرائط طقس مدمجة على طول القاع</li>
                  </ul>
                </div>
              </div>

              {/* Locking System */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <Lock className="w-6 h-6" />
                    نظام القفل
                  </h2>
                  <div className="w-16 h-0.5 bg-primary mb-6"></div>
                </div>

                <div className="space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• نظام قفل متعدد النقاط من طراز RB507 4-Way</li>
                    <li>• أربعة مزاليج أمامية محملة بنابض</li>
                    <li>• مزاليج سفلية وعلوية معززة</li>
                    <li>• مزاليج ثابتة تشبه الخطاف</li>
                    <li>• أسطوانة مقاومة للتلاعب عالية الأمان من RB</li>
                    <li>• أغطية حماية أمنية على الجانبين</li>
                  </ul>
                </div>
              </div>

              {/* Frame */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <Shield className="w-6 h-6" />
                    الإطار
                  </h2>
                  <div className="w-16 h-0.5 bg-primary mb-6"></div>
                </div>

                <div className="space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• إطار فولاذي مجلفن بسماكة 16 gauge مفرد أو مزدوج محفور قابل للطرق</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary text-center mb-12">منتجات ذات صلة</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div 
                  className="w-full h-48 bg-cover bg-center bg-no-repeat rounded-lg mb-4 cursor-pointer hover:shadow-glow transition-shadow"
                  style={{ backgroundImage: `url(${fireDoor})` }}
                />
                <h3 className="font-semibold mb-2">أوكسفورد للحريق</h3>
                <p className="text-sm text-muted-foreground">سلسلة TOP FORMICA</p>
              </div>
              
              <div className="text-center">
                <div 
                  className="w-full h-48 bg-cover bg-center bg-no-repeat rounded-lg mb-4 cursor-pointer hover:shadow-glow transition-shadow"
                  style={{ backgroundImage: `url(${fireDoor})` }}
                />
                <h3 className="font-semibold mb-2">فينيسيا للحريق</h3>
                <p className="text-sm text-muted-foreground">سلسلة TOP PREMIUM</p>
              </div>
              
              <div className="text-center">
                <div 
                  className="w-full h-48 bg-cover bg-center bg-no-repeat rounded-lg mb-4 cursor-pointer hover:shadow-glow transition-shadow"
                  style={{ backgroundImage: `url(${fireDoor})` }}
                />
                <h3 className="font-semibold mb-2">ديوت للحريق</h3>
                <p className="text-sm text-muted-foreground">سلسلة TOP PREMIUM</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default RenaissanceFireDoors;