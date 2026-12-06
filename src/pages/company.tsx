import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import topImage from "@/assets/amora.jpg";
import bottomImage from "@/assets/amora2.jpg";

const Company = () => {

  const visionItems = [
    {
      title: "الأمان",
      description: "نوفر أعلى مستويات الأمان والحماية من خلال تقنيات متطورة ومواد عالية الجودة تضمن سلامة عملائنا"
    },
    {
      title: "الاحترافية", 
      description: "فريق من الخبراء المتخصصين يعمل بأعلى المعايير المهنية لتقديم خدمات استثنائية"
    },
    {
      title: "الموثوقية",
      description: "سجل حافل من النجاحات والثقة التي بناها عملاؤنا على مدار سنوات من الالتزام والجودة"
    },
    {
      title: "الابتكار المستمر",
      description: "نستثمر في البحث والتطوير لنبقى في المقدمة ونقدم حلولاً مبتكرة تلبي احتياجات المستقبل"
    },
    {
      title: "التصميم المتميز",
      description: "نجمع بين الجمالية والوظائف العملية لننتج أبواباً تتميز بالأناقة والأداء الفائق"
    },
    {
      title: "الاستدامة",
      description: "منتجنا مصمم ليصمد طويلاً، باستخدام مواد عالية الجودة وعمليات تصنيع دقيقة، ليبقى معك لفترة طويلة دون فقدان كفاءته أو جودته"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Terminal Door",
          "alternateName": "أبواب تيرمينال",
          "url": "https://terminaldoor.com",
          "logo": "https://terminaldoor.com/assets/terminal-door-logo.png",
          "description": "شركة رائدة في تصنيع الأبواب الأمنية وأبواب الحريق والأبواب الداخلية في فلسطين",
          "foundingDate": "2010",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "PS",
            "addressRegion": "نابلس"
          },
          "sameAs": [
            "https://www.facebook.com/terminaldoor",
            "https://www.instagram.com/terminaldoor"
          ]
        })}
      </script>

      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-background border-b border-border">
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              تيرمينال دور - الأمان المبتكر
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight">
              TERMINAL DOOR
              <br />
              <span className="text-3xl md:text-4xl font-normal text-muted-foreground">
                ابتكار في الأمان
              </span>
            </h1>
            <div className="grid md:grid-cols-2 gap-12 mt-16">
              <div className="text-muted-foreground text-lg leading-relaxed space-y-4">
                <p>
                  نحن في تيرمينال دور نفتخر بكوننا الرواد في صناعة الأبواب الأمنية المتطورة 
                  في فلسطين. منذ تأسيسنا، نسعى لتقديم حلول أمنية مبتكرة 
                  تجمع بين أحدث التقنيات والتصميم العصري.
                </p>
                <p>
                رؤيتنا تقوم على الالتزام بأعلى معايير الجودة والأمان، مع التركيز على 
                  احتياجات عملائنا وتطلعاتهم المستقبلية. نؤمن بأن الأمان ليس مجرد منتج، 
                  بل استثمار في راحة البال والثقة.
                </p>
              </div>
              <div className="text-muted-foreground text-lg leading-relaxed space-y-4">
                <p>
                  مع فريق من الخبراء المتخصصين ومصنع مجهز بأحدث التقنيات، نضمن تقديم 
                  منتجات تتفوق على التوقعات. كل باب ننتجه يخضع لاختبارات صارمة لضمان 
                  مطابقته لأعلى المعايير الدولية.
                </p>
                <p>
                  رؤيتنا هي أن نكون الخيار الأول لكل من يبحث عن الأمان والجودة والتميز 
                  في عالم الأبواب الأمنية، ونواصل السعي لتحقيق هذا الهدف كل يوم.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research & Development Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-8">
                البحث والتطوير والمعايير
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  نستثمر بكثافة في البحث والتطوير لنبقى في مقدمة الابتكار. فريقنا 
                  المختص يعمل باستمرار على تطوير تقنيات جديدة وتحسين المنتجات الحالية 
                  لتلبية احتياجات السوق المتغيرة.
                </p>
                <p>
                  مختبراتنا المتقدمة مجهزة بأحدث المعدات لاختبار مقاومة الحريق، 
                  والأمان، والمتانة. نتبع المعايير الدولية الصارمة ونحصل على شهادات 
                  الجودة من هيئات معتمدة عالمياً.
                </p>
                <p>
                  التطوير المستمر ليس فقط في المنتجات، بل أيضاً في عمليات التصنيع 
                  والخدمات المقدمة للعملاء. نؤمن بأن الابتكار هو مفتاح النجاح 
                  والاستدامة في هذه الصناعة.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={topImage} 
                alt="مختبرات البحث والتطوير"
                className="w-full h-96 object-cover rounded-2xl shadow-elegant"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">مختبرات متقدمة</h3>
                  <p className="text-lg text-white/90">
                    تجهيزات عالمية لضمان أعلى معايير الجودة
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Vision Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">رؤية شركة تيرمينال دور</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              نسعى لتكون رؤيتنا الموجه الأساسي في كل ما نقوم به، من التصميم والتصنيع 
              إلى الخدمة والدعم، لنحقق معاً مستقبلاً أكثر أماناً وجمالاً
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Text list */}
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
              {visionItems.map((item, index) => (
                <div key={index} className="text-right">
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-7 max-w-prose">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            {/* Side image */}
            <div className="rounded-2xl overflow-hidden shadow-elegant bg-background">
              <img
                src={bottomImage}
                alt="رؤية تيرمينال دور"
                className="w-full h-[520px] md:h-[640px] object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-elegant">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            انضم إلى رحلة التميز معنا
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            اكتشف كيف يمكن لخبرتنا وابتكاراتنا أن تحقق لك الأمان والجودة التي تستحقها
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="inline-flex items-center gap-3 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-glow"
            >
              استكشف منتجاتنا
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors"
            >
              تواصل معنا
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;