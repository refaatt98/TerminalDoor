import { Card, CardContent } from "@/components/ui/card";
import { Home, MapPin, Shield, Award } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Home className="w-16 h-16 text-primary mb-8" />,
      title: "حماية أبواب منزلك",
      description: "احرص على أمان منزلك باستخدام أبواب متينة وعالية الجودة. صُممت لتوفير حماية قوية ضد أي محاولة اقتحام، مع مواد متينة وتصميم محكم يضمن سلامة منزلك وأمان عائلتك"
    },
    {
      icon: <MapPin className="w-16 h-16 text-primary mb-8" />,
      title: "صنع في فلسطين",
      description: "مجموعة Terminal Door تبقى رائدة في الصناعة في فلسطين. متوافق مع أشد معايير الأمان، ستشعر دائماً بالحماية مع منتجاتنا المصنوعة في فلسطين."
    },
    {
      icon: <Shield className="w-16 h-16 text-primary mb-8" />,
      title: "أمان عالي",
      description: "الأمان والحماية هما القيم الأساسية في تصنيع منتجاتنا عالية الأمان. ضمان البحث والتطوير المتقدم يضمن الجودة الغير قابلة للمساومة"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            يمكنكم الاعتماد علينا!
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-elegant hover:shadow-glow transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-primary">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;