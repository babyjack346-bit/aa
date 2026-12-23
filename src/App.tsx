import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Home,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ABOUT_IMAGE_PATH,
  BUSINESS_INFO,
  CTA_CORGI_IMAGE_PATH,
  EXTRA_SERVICES,
  PRIMARY_SERVICES,
  ServiceId,
  TESTIMONIALS,
} from './data/biluData';
import { BiluLogoBadge, BiluWaveDivider, PawIcon } from './components/BiluBrand';
import { Header } from './components/Header';
import { HeroVideo } from './components/HeroVideo';
import { GallerySection } from './components/GallerySection';
import { WhatsAppFilterSection } from './components/WhatsAppFilterSection';
import { WhatsAppModal } from './components/WhatsAppModal';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('Creche');
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [aboutImgError, setAboutImgError] = useState(false);
  const [serviceImgErrors, setServiceImgErrors] = useState<Record<string, boolean>>({});
  const [corgiImgError, setCorgiImgError] = useState(false);

  const openWhatsAppModal = (service?: ServiceId) => {
    if (service) {
      setSelectedService(service);
    }
    setIsWhatsAppModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#04142E] text-white overflow-x-clip">
      <Header onScheduleClick={() => openWhatsAppModal()} />

      <main>
        {/* HERO SECTION — Exact uploaded animated hero video */}
        <HeroVideo />

        {/* SOBRE O BILU BILU — Matching mockup 2-column split */}
        <section
          id="sobre"
          className="relative pt-12 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#04142E] via-[#051C3E] to-[#04142E] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Golden retriever in colorful ball pit with yellow paw corner */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden border-2 border-white/80 shadow-2xl bg-[#082046] aspect-[16/10]">
                  {aboutImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B4C6F] to-[#04142E] p-8 text-center">
                      <PawIcon className="w-16 h-16 text-[#FFD21E] mb-3" />
                      <p className="font-display font-bold text-xl text-white">
                        {BUSINESS_INFO.shortName}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={ABOUT_IMAGE_PATH}
                      alt="Golden retriever sorridente em piscina de bolinhas colorida no Bilu Bilu"
                      referrerPolicy="no-referrer"
                      onError={() => setAboutImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <PawIcon className="w-12 h-12 sm:w-16 sm:h-16 text-[#FFD21E] absolute -bottom-5 -left-4 -rotate-12 drop-shadow-lg pointer-events-none" />
              </div>

              {/* Right: Sobre o Bilu Bilu copy */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-block bg-[#FFD21E] text-[#04142E] font-display font-extrabold text-xs sm:text-sm px-4 py-1.5 rounded-full">
                  Sobre o Bilu Bilu
                </div>

                <h2 className="font-display font-extrabold italic text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-white bilu-heading-balance">
                  Diversão, cuidado
                  <br />e muito <span className="text-[#FFD21E]">amor!</span>
                </h2>

                <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                  {BUSINESS_INFO.aboutText}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#00B8F0]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#FFD21E]" />
                    <span>Jardim América, Goiânia/GO</span>
                  </span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#FFD21E]" />
                    <span>Seg–Sex 7h–19h · Sáb–Dom 8h–12h</span>
                  </span>
                </div>

                <div className="pt-2">
                  <a
                    href="#galeria"
                    className="inline-flex items-center gap-2.5 bg-[#FFD21E] hover:bg-[#FFE04F] text-[#04142E] font-display font-extrabold text-sm sm:text-base px-6 py-3 rounded-full shadow-lg transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Conheça nosso espaço</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Wave divider between Sobre and Nossos Serviços */}
        <BiluWaveDivider topColor="#04142E" bottomColor="#031229" />

        {/* NOSSOS SERVIÇOS — Matching exact 4-card mockup grid + Creche & Hotel row */}
        <section
          id="servicos"
          className="relative py-16 md:py-20 bg-[#031229]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10">
              <span className="h-[2px] w-12 sm:w-28 bg-[#FFD21E]/80 rounded-full" />
              <h2 className="font-display font-extrabold italic text-3xl sm:text-4xl text-white text-center bilu-heading-balance">
                Nossos <span className="text-[#FFD21E]">Serviços</span>
              </h2>
              <span className="h-[2px] w-12 sm:w-28 bg-[#FFD21E]/80 rounded-full" />
            </div>

            {/* Primary 4 mockup cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {PRIMARY_SERVICES.map((service) => (
                <div
                  key={service.id}
                  onClick={() => openWhatsAppModal(service.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openWhatsAppModal(service.id);
                    }
                  }}
                  aria-label={`Solicitar ${service.title} pelo WhatsApp`}
                  className="group relative rounded-2xl overflow-hidden border border-white/60 bg-[#082046] flex flex-col bilu-service-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B4C6F]">
                    {service.image && !serviceImgErrors[service.id] ? (
                      <img
                        src={service.image}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setServiceImgErrors((prev) => ({
                            ...prev,
                            [service.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0B4C6F] to-[#04142E]">
                        <PawIcon className="w-12 h-12 text-[#FFD21E]" />
                      </div>
                    )}
                  </div>

                  {/* Dark bottom panel matching mockup */}
                  <div className="relative bg-gradient-to-b from-[#0C1D35] to-[#041022] px-5 pt-4 pb-5 flex-1 flex flex-col justify-between">
                    <div className="border-b border-white/15 pb-2.5 mb-3">
                      <h3 className="font-display font-extrabold italic text-xl text-white leading-tight">
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <p className="text-xs sm:text-sm text-white/85 leading-snug">
                        {service.description}
                      </p>
                      <span
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FFD21E] text-[#04142E] shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Extra 2 services: Creche & Hotel/Hospedagem */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 mt-6">
              {EXTRA_SERVICES.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => openWhatsAppModal(service.id)}
                  className="group w-full text-left rounded-2xl bg-[#082046] border border-[#00B8F0]/35 hover:border-[#FFD21E] px-6 py-5 flex items-center justify-between gap-5 bilu-service-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 rounded-full bg-[#04142E] border-2 border-[#FFD21E] flex items-center justify-center text-[#00B8F0] shrink-0">
                      {idx === 0 ? (
                        <Sparkles className="w-6 h-6 text-[#FFD21E]" />
                      ) : (
                        <Home className="w-6 h-6 text-[#FFD21E]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold italic text-xl text-white">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 mt-0.5 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFD21E] text-[#04142E] shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* GALERIA — All 4 real uploaded photos */}
        <GallerySection />

        {/* DEPOIMENTOS REAIS DO INSTAGRAM */}
        <section
          id="depoimentos"
          className="relative py-16 md:py-20 bg-gradient-to-b from-[#04142E] via-[#051B3A] to-[#04142E]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-3 sm:gap-5 mb-10">
              <span className="h-[2px] w-10 sm:w-24 bg-[#FFD21E]/80 rounded-full" />
              <div className="flex items-center gap-2.5">
                <PawIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FFD21E] shrink-0" />
                <h2 className="font-display font-extrabold italic text-2xl sm:text-4xl text-white text-center bilu-heading-balance">
                  O que dizem <span className="text-[#FFD21E]">nossos clientes</span>
                </h2>
              </div>
              <span className="h-[2px] w-10 sm:w-24 bg-[#FFD21E]/80 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#082046] border border-[#00B8F0]/25 rounded-2xl p-6 flex items-center gap-4 shadow-xl"
                >
                  {/* Crisp brand-tinted monogram avatar (no fake stock faces for real named clients) */}
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.avatarBg} border-2 border-white/80 flex items-center justify-center shrink-0 shadow-md`}
                    aria-hidden="true"
                  >
                    <span
                      className={`font-display font-extrabold text-xl ${item.avatarText}`}
                    >
                      {item.initials}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <blockquote className="text-sm sm:text-base font-medium text-white leading-snug">
                      “{item.quote}”
                    </blockquote>

                    <div
                      className="flex items-center gap-0.5 mt-2.5 mb-1.5"
                      aria-label="5 de 5 estrelas"
                    >
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="w-4 h-4 fill-[#FFD21E] text-[#FFD21E]"
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-white/75 flex-wrap">
                      <span className="font-bold text-white">{item.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>Instagram</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRÉ-ATENDIMENTO & FILTRAGEM WHATSAPP */}
        <WhatsAppFilterSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />

        {/* BOTTOM CTA BANNER — Matching mockup Corgi wave banner */}
        <section className="relative bg-[#041836] overflow-hidden border-t border-[#FFD21E]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 py-10 lg:py-0 lg:min-h-[260px]">
              {/* Left text & paw */}
              <div className="lg:col-span-5 flex items-center gap-4 z-10">
                <PawIcon className="w-12 h-12 sm:w-14 sm:h-14 text-[#FFD21E] shrink-0 -rotate-12" />
                <div>
                  <h2 className="font-display font-extrabold italic text-2xl sm:text-3xl lg:text-4xl text-white leading-tight bilu-heading-balance">
                    Venha conhecer o <span className="text-[#FFD21E]">Bilu Bilu!</span>
                  </h2>
                  <p className="text-sm sm:text-base italic font-medium text-white/85 mt-1">
                    Seu pet merece esse carinho!
                  </p>
                </div>
              </div>

              {/* Center WhatsApp CTA button */}
              <div className="lg:col-span-3 flex lg:justify-center z-10">
                <button
                  type="button"
                  onClick={() => openWhatsAppModal()}
                  className="inline-flex items-center gap-2.5 bg-[#FFD21E] hover:bg-[#FFE04F] text-[#04142E] font-display font-extrabold text-base px-7 py-3.5 rounded-full shadow-xl transition-transform active:scale-95 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Fale Conosco</span>
                </button>
              </div>

              {/* Right Corgi image seamlessly blended on #041836 navy background */}
              <div className="lg:col-span-4 relative flex justify-center lg:justify-end">
                {corgiImgError ? (
                  <div className="w-48 h-48 flex items-center justify-center">
                    <PawIcon className="w-20 h-20 text-[#00B8F0]/40" />
                  </div>
                ) : (
                  <img
                    src={CTA_CORGI_IMAGE_PATH}
                    alt="Corgi feliz sorrindo no Bilu Bilu"
                    referrerPolicy="no-referrer"
                    onError={() => setCorgiImgError(true)}
                    className="w-full max-w-[380px] lg:max-w-[430px] h-auto object-cover object-right rounded-2xl lg:rounded-none"
                  />
                )}
              </div>
            </div>
          </div>
          {/* Bottom cyan/yellow trim */}
          <div className="h-2.5 w-full bg-gradient-to-r from-[#FFD21E] via-[#00B8F0] to-[#FFD21E]" />
        </section>
      </main>

      {/* QUIET FOOTER with complete real business details */}
      <footer className="bg-[#030E21] text-white/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-white/10">
            <div className="md:col-span-4 flex items-center gap-4">
              <BiluLogoBadge size="md" />
              <div>
                <p className="font-display font-extrabold italic text-xl text-white">
                  {BUSINESS_INFO.shortName}
                </p>
                <p className="text-xs italic text-[#FFD21E] font-semibold">
                  {BUSINESS_INFO.slogan}
                </p>
                <p className="text-xs text-white/65 mt-1">
                  Creche, Hotel e Pet Shop
                </p>
              </div>
            </div>

            <div className="md:col-span-5 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD21E] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFD21E] shrink-0 mt-0.5" />
                <div>
                  <p>{BUSINESS_INFO.hoursWeekday}</p>
                  <p>{BUSINESS_INFO.hoursWeekend}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <button
                type="button"
                onClick={() => openWhatsAppModal()}
                className="flex items-center gap-2.5 hover:text-[#FFD21E] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#FFD21E] shrink-0" />
                <span className="tabular-nums">{BUSINESS_INFO.whatsappDisplay}</span>
              </button>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#FFD21E] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#FFD21E] shrink-0" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
            <p>© 2026 {BUSINESS_INFO.name}. Todos os direitos reservados.</p>
            <p>Jardim América, Goiânia/GO</p>
          </div>
        </div>
      </footer>

      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />
    </div>
  );
}
