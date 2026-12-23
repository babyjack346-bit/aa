import React, { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BUSINESS_INFO, HERO_VIDEO_PATH } from '../data/biluData';
import { BiluWaveDivider } from './BiluBrand';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <section
      id="inicio"
      className="relative w-full bg-[#04142E] overflow-hidden"
      aria-label="Apresentação Bilu Bilu"
    >
      {/* Semantic heading for accessibility & SEO while keeping the video artwork unobstructed */}
      <h1 className="sr-only">
        {BUSINESS_INFO.heroHeadline} — {BUSINESS_INFO.name}
      </h1>

      <div className="relative w-full aspect-video md:aspect-auto md:h-[calc(100svh-72px)] bg-[#04142E] overflow-hidden">
        <video
          ref={videoRef}
          src={HERO_VIDEO_PATH}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center bg-[#04142E]"
          aria-label="Vídeo de apresentação do Bilu Bilu Creche, Hotel e Pet Shop"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          Seu navegador não suporta reprodução de vídeo.
        </video>

        {/* Discreet playback controls */}
        <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#04142E]/80 hover:bg-[#04142E] border border-white/25 text-white hover:text-[#FFD21E] transition-colors backdrop-blur-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Ativar som do vídeo' : 'Desativar som do vídeo'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#04142E]/80 hover:bg-[#04142E] border border-white/25 text-white hover:text-[#FFD21E] transition-colors backdrop-blur-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Layered yellow / cyan / navy wave transition directly under the full-screen video */}
      <div className="relative z-10 -mt-1 pointer-events-none">
        <BiluWaveDivider topColor="#04142E" bottomColor="#04142E" />
      </div>
    </section>
  );
}
