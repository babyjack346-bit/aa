import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/biluData';
import { PawIcon } from './BiluBrand';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
    );
  };

  return (
    <section
      id="galeria"
      className="relative py-16 md:py-20 bg-[#04142E] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading matching mockup divider line aesthetic */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
          <span className="h-[2px] w-12 sm:w-24 bg-[#FFD21E]/80 rounded-full" />
          <h2 className="font-display font-extrabold italic text-3xl sm:text-4xl text-white text-center bilu-heading-balance">
            Nossa <span className="text-[#FFD21E]">Galeria</span>
          </h2>
          <span className="h-[2px] w-12 sm:w-24 bg-[#FFD21E]/80 rounded-full" />
        </div>
        <p className="text-center text-sm sm:text-base text-white/80 max-w-2xl mx-auto mb-10">
          Fotos reais da nossa turminha aproveitando os dias de festa, brincadeira e carinho no Bilu Bilu.
        </p>

        {/* 4-column photo grid displaying all 4 uploaded real photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#082046] border border-[#00B8F0]/25 text-left bilu-service-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
              aria-label={`Ampliar foto: ${photo.title}`}
            >
              {failedImages[photo.id] ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B4C6F] to-[#04142E] p-6 text-center">
                  <PawIcon className="w-12 h-12 text-[#FFD21E] mb-3" />
                  <p className="font-display font-bold text-lg text-white">
                    {photo.title}
                  </p>
                </div>
              ) : (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                  }
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030E21]/95 via-[#030E21]/65 to-transparent pt-14 pb-4 px-4">
                <h3 className="font-display font-extrabold italic text-lg text-white leading-tight">
                  {photo.title}
                </h3>
                <p className="text-xs text-white/80 mt-1 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[70] bg-[#020A18]/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#082046] border border-[#00B8F0]/30 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fechar visualização"
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#04142E]/85 text-white hover:text-[#FFD21E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#030E21] max-h-[75vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Foto anterior"
                className="absolute left-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#04142E]/85 text-white hover:text-[#FFD21E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Próxima foto"
                className="absolute right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#04142E]/85 text-white hover:text-[#FFD21E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-[#082046]">
              <div>
                <h3 className="font-display font-extrabold italic text-xl text-white">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-white/80">{activePhoto.caption}</p>
              </div>
              <span className="text-xs font-medium text-[#FFD21E] tabular-nums shrink-0">
                {(activeIndex ?? 0) + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
