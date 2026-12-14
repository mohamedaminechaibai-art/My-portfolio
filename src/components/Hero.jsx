import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Hero({ videoId = 'YOUR_VIDEO_ID' }) {
  const containerRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.hero-text-element', {
      y: 25,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      clearProps: 'transform',
    });
    tl.from(
      '.hero-video-panel',
      { scale: 0.95, opacity: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    );
  }, { scope: containerRef });

  return (
    <section id="hero" className="py-16 sm:py-20 relative max-w-6xl mx-auto px-6" ref={containerRef}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <p className="hero-text-element font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mb-3">
            01 — Portfolio
          </p>
          <h1 className="hero-text-element font-grotesk text-5xl md:text-7xl font-bold text-black leading-[1.02] mb-4">
            Full stack <br />
            <span className="text-yellow-300 [-webkit-text-stroke:2px_#000] px-2 box-decoration-clone">web developer</span>
          </h1>
          <div className="hero-text-element h-2 w-24 bg-yellow-300 border-2 border-black mb-6" />

          <p className="hero-text-element text-base sm:text-lg text-black/75 mb-8 border-l-4 border-yellow-400 pl-4 max-w-lg leading-relaxed">
            Hi, I&apos;m Amine — a Full-Stack Web Developer passionate about building high-performance
            applications and crisp, modern user experiences.
            <span className="block mt-2 font-mono text-xs uppercase tracking-[0.18em] text-black">
              Got 30 seconds? Hit play for more info!
            </span>
          </p>

          <div className="hero-text-element flex gap-6 items-center">
            <a
              href="#projects"
              className="inline-block bg-yellow-300 text-black border-2 border-black px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] shadow-[4px_4px_0_0_#000] transition-all duration-200 hover:bg-black hover:text-yellow-300 hover:-translate-y-0.5"
            >
              Start game
            </a>
          </div>
        </div>

        <div
          className={`hero-video-panel aspect-video flex flex-col justify-center items-center relative border-2 border-black bg-white shadow-[8px_8px_0_0_#000] overflow-hidden select-none ${
            !isVideoPlaying ? 'cursor-pointer group' : ''
          }`}
          onClick={!isVideoPlaying ? () => setIsVideoPlaying(true) : undefined}
        >
          {isVideoPlaying ? (
            <iframe
              className="absolute inset-0 w-full h-full z-20 border-0"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title="Amine Intro Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="text-center">
              <button
                type="button"
                aria-label="Play intro video"
                className="w-16 h-16 border-2 border-black flex items-center justify-center mx-auto mb-4 bg-white text-black transition-colors duration-300 group-hover:bg-yellow-300 group-hover:text-black"
              >
                <Play className="ml-1" size={24} fill="currentColor" />
              </button>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60">
                [ Click to play ]
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}