import React from "react";
import ta3aja from "@/assets/ta3aja.jpg";

const About = () => {
  // Image-only mode: set your desired image here
  const imageSrc: string = ta3aja;
  return (
    <section id="about" className="py-20 bg-background scroll-mt-24 md:scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <header>
              <h2 className="text-4xl font-bold text-primary">
                عن Terminal Door
                <br />
              </h2>

            </header>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
              نعمل بفريق متكامل يجمع بين الخبرة والاحترافية في مجال صناعة الأبواب الأمنية وأبواب Multi-Lock.
              </p>
              <p>
              بخبرة تتجاوز العشرين عاماً في مجال الأبواب ومنتجات الحماية والأمان المنزلي والتجاري.
              </p>
              <p>
              الشركة متخصصة في تصنيع أبواب المداخل الأمنية، الأبواب الداخلية، أبواب الحريق، منتجات القفل المتعدد، منتجات الأمان والحماية.
              </p>
              <p>
              نتميّز بتصنيع الأبواب من الصفر وفق أعلى المعايير العالمية، مع اختصاص شامل في جميع أنواع أبواب الـ Multi-Lock وأنظمة الحماية المتقدمة.
              </p>
              <p>
              تميزنا يظهر في جودة التصنيع والدقة في التفاصيل، لنكون الخيار الأول لكل منزل وكل مؤسسة تبحث عن الأمان والاطمئنان في فلسطين.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img
              src={imageSrc}
              alt="Terminal Door - متخصصون في الأبواب الأمنية وأبواب Multi-Lock عالية الجودة - Security doors and multi-lock systems manufacturer"
              className="w-full max-w-md h-auto rounded-xl shadow-xl object-contain mx-auto"
              loading="lazy"
              title="Terminal Door - أبواب أمنية عالية الجودة"
            />
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default About;