import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import Footer from "@/components/Footer";

const faqData = [
  {
    id: 1,
    question: "ما هي أنواع الأبواب المتوفرة لديكم؟",
    answer: "نوفر أبواب حديدية تجمع بين الأمان والتصاميم العصرية الأنيقة، لتضيف لمسة حديثة على منزلك أو مكتبك. أبوابنا قوية ومتينة، مزودة بأنظمة قفل متقدمة، مقاومة للصدأ والتآكل، وتتوفر بمجموعة واسعة من التصاميم والأحجام لتلائم كل احتياجاتك الأمنية بأسلوب عصري وجذاب ."
  },
  {
    id: 2,
    question: "كم تستغرق عملية التركيب؟",
    answer: "عادةً ما يستغرق تركيب أبوابنا من نصف ساعة إلى ساعة فقط، حسب نوع الباب، مع ضمان التركيب بأعلى معايير الجودة والأمان على يد فريقنا المتخصص ."
  },
  {
    id: 3,
    question: "هل تقدمون ضمان على المنتجات؟",
    answer: "نعم، نقدم ضمان شامل على جميع منتجاتنا لمدة عشر سنوات حسب نوع الباب. الضمان يشمل العيوب المصنعية وقطع الغيار الأساسية ."  
  },
  {
    id: 4,
    question: "هل يمكنني طلب تصميم مخصص؟",
    answer: "بالطبع! نوفر خدمة التصميم المخصص لتلبية احتياجاتك الخاصة. يمكنك اختيار الألوان، الأحجام، والتصاميم التي تناسب ديكور منزلك أو مكتبك."
  },
  {
    id: 5,
    question: "ما هي طرق الدفع المتاحة؟",
    answer: "نقبل جميع طرق الدفع الرئيسية بما في ذلك النقد، البطاقات الائتمانية، التحويل البنكي، كما نوفر خيارات الدفع بالتقسيط للمشاريع الكبيرة."
  },
  {
    id: 6,
    question: "ما هي مناطق التوصيل المتاحة لدينا؟",
    answer: "نحن نوصل أبوابنا إلى أي مكان في فلسطين، أينما كنت! فريقنا جاهز لتقديم الخدمة بسرعة وسهولة، مع تحديد تكلفة التوصيل حسب الموقع ."
  },
  {
    id: 7,
    question: "كيف يمكنني الحصول على عرض سعر؟",
    answer: "يمكنك الحصول على عرض سعر من خلال زيارة معرضنا، الاتصال بنا مباشرة، أو إرسال رسالة عبر واتساب. سيقوم فريقنا بزيارتك لأخذ القياسات وتقديم العرض المناسب."
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/50 to-primary/5">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
            <HelpCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent mb-6">
            الأسئلة الشائعة
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            تجد هنا إجابات على أهم الأسئلة حول منتجاتنا وخدماتنا
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <Card 
                key={faq.id} 
                className="overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Collapsible>
                  <CollapsibleTrigger 
                    className="w-full p-0 group"
                    onClick={() => toggleItem(faq.id)}
                  >
                    <CardContent className="p-6 hover:bg-primary/5 transition-all duration-200 cursor-pointer">
                      <div className="flex items-center justify-between text-right">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                            {faq.question}
                          </h3>
                        </div>
                        <div className="mr-4 flex-shrink-0">
                          {openItems.includes(faq.id) ? (
                            <ChevronUp className="w-5 h-5 text-primary transition-all duration-300 transform group-hover:scale-110" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all duration-300 transform group-hover:scale-110" />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="overflow-hidden transition-all duration-500 ease-in-out data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <CardContent className="px-6 pb-6 pt-0">
                      <div className="border-t border-border/30 pt-4 animate-fade-in">
                        <p className="text-muted-foreground leading-relaxed text-right">
                          {faq.answer}
                        </p>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '800ms' }}>
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  لم تجد إجابة لسؤالك؟
                </h3>
                <p className="text-muted-foreground mb-6">
                  فريق خدمة العملاء جاهز لمساعدتك في أي وقت
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="https://wa.me/970599222931" 
                    className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  >
                    تواصل عبر واتساب
                  </a>
                  <a 
                    href="tel:+970599222931" 
                    className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  >
                    اتصل بنا الآن
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}