const Stats = () => {
  const stats = [
    {
      number: "20+",
      label: "عاماً من الجودة و الخبرة والتميّز في المجال"
    },
    {
      number: "100%",
      label: "تصنيع محلي بمعايير عالمية"
    },
    {
      number: "32,000+",
      label: "منازل و مؤسسات مجهزة بأبوابنا المميزة"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-glow"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            فخر الصناعة الوطني
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="text-5xl md:text-6xl font-bold mb-4 text-white">
                {stat.number}
              </div>
              <p className="text-lg opacity-90 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;