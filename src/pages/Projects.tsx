import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Projects = () => {
  const [projectImages, setProjectImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjectImages();
  }, []);

  const fetchProjectImages = async () => {
    try {
      const { data, error } = await supabase
        .from('project_images')
        .select('file_path')
        .eq('is_active', true)
        .order('uploaded_at', { ascending: false });

      if (error) throw error;

      const imageUrls = data.map(item => {
        const { data: urlData } = supabase.storage
          .from('project-images')
          .getPublicUrl(item.file_path);
        return urlData.publicUrl;
      });

      setProjectImages(imageUrls);
    } catch (error) {
      console.error('Error fetching project images:', error);
    } finally {
      setLoading(false);
    }
  };

  const openImage = (image: string, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (projectImages.length === 0) return;
    
    let newIndex = selectedIndex;
    if (direction === 'prev') {
      newIndex = selectedIndex > 0 ? selectedIndex - 1 : projectImages.length - 1;
    } else {
      newIndex = selectedIndex < projectImages.length - 1 ? selectedIndex + 1 : 0;
    }
    
    setSelectedIndex(newIndex);
    setSelectedImage(projectImages[newIndex]);
  };

  // Prevent page scroll when touching the image
  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mb-4 sm:mb-6">
            مشاريعنا المنجزة
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            معرض لأبرز الأبواب التي قمنا بتصنيعها وتركيبها للعملاء، كل مشروع يعكس التزامنا بالجودة والإتقان
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-8 sm:py-12 md:py-16 px-4">
        <div className="container mx-auto">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="mt-4 text-muted-foreground">جاري تحميل الصور...</p>
            </div>
          ) : projectImages.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">لا توجد صور مشاريع حتى الآن</p>
              <p className="text-muted-foreground mt-2">قم بإضافة صور من لوحة الإدارة</p>
            </div>
          ) : (
            /* Responsive Grid - 3 columns on desktop */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {projectImages.map((image, index) => (
                <div
                  key={index}
                  className="cursor-pointer group"
                  onClick={() => openImage(image, index)}
                >
                  <div className="relative overflow-hidden rounded-lg sm:rounded-xl shadow-elegant bg-card h-40 sm:h-56 md:h-64">
                    <img
                      src={image}
                      alt={`مشروع ${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-white">
                        <div className="w-8 h-8 sm:w-12 sm:h-12 border-2 border-white rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 sm:w-6 sm:h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal with Navigation */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-hidden"
          onClick={() => setSelectedImage(null)}
          style={{ touchAction: 'none' }}
        >
          <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img
              src={selectedImage}
              alt="مشروع مكبر"
              className="max-w-full max-h-full object-contain rounded-lg shadow-glow select-none"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              draggable={false}
            />
            
            {/* Close Button - Enhanced 3D */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/20 hover:bg-white/30 active:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all duration-200 shadow-2xl border border-white/30 hover:border-white/50 hover:scale-110 active:scale-95"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                transform: 'translateZ(0)'
              }}
            >
              <svg
                className="w-6 h-6 drop-shadow-lg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Navigation Arrows - Enhanced 3D */}
            {projectImages.length > 1 && (
              <>
                {/* Previous Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('prev');
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 hover:bg-white/30 active:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all duration-200 shadow-2xl border border-white/30 hover:border-white/50 hover:scale-110 active:scale-95 z-10"
                  style={{
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                    transform: 'translateZ(0)'
                  }}
                >
                  <ChevronLeft className="w-7 h-7 drop-shadow-lg" strokeWidth={2.5} />
                </button>

                {/* Next Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('next');
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 hover:bg-white/30 active:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all duration-200 shadow-2xl border border-white/30 hover:border-white/50 hover:scale-110 active:scale-95 z-10"
                  style={{
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                    transform: 'translateZ(0)'
                  }}
                >
                  <ChevronRight className="w-7 h-7 drop-shadow-lg" strokeWidth={2.5} />
                </button>
              </>
            )}

            {/* Image Counter - Enhanced */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 text-white text-sm font-medium border border-white/30 shadow-xl">
              {selectedIndex + 1} / {projectImages.length}
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="bg-gradient-elegant rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
              هل لديك مشروع جديد؟
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto">
              نحن جاهزون لتحويل رؤيتك إلى واقع. تواصل معنا اليوم لمناقشة مشروعك القادم
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-glow text-sm sm:text-base"
            >
              تواصل معنا
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;