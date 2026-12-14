import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const techCategories = [
  {
    title: 'FRONTEND ARCHITECTURE',
    badge: 'CLIENT // UI',
    techs: ['React 19', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'GSAP Animations', 'Material UI (MUI)'],
  },
  {
    title: 'LARAVEL & BACKEND CORE',
    badge: 'SERVER // API',
    techs: ['Laravel 11 / MVC', 'PHP 8 (OOP / PDO)', 'REST APIs & Sanctum', 'Form Requests & Policies', 'Queues & Jobs', 'Webhook Idempotency'],
  },
  {
    title: 'DATA LAYER & INTEGRITY',
    badge: 'DATA // ACID',
    techs: ['MySQL / Relational DB', 'Eloquent ORM', 'DB Transactions', 'Indexing & Eager Load', 'Redis / File Caching', 'Private File Storage'],
  },
  {
    title: 'TESTING & WORKFLOW',
    badge: 'DEVOPS // QA',
    techs: ['Pest / PHPUnit Tests', 'Vite Build Tool', 'Git & GitHub', 'Vercel & CI/CD', 'Composer & npm', 'Postman API QA'],
  },
];

export default function TechStackGrid() {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const dragStartX = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(390);

  const totalItems = techCategories.length;

  useEffect(() => {
    const updateWidth = () => setCardWidth(window.innerWidth < 480 ? 300 : 390);
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const radius = cardWidth / 2 / Math.tan(Math.PI / totalItems);

  useGSAP(
    () => {
      gsap.from('.tech-header', {
        scrollTrigger: { trigger: '.tech-header', start: 'top 85%', toggleActions: 'play none none none' },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      const panels = gsap.utils.toArray('.carousel-panel');
      panels.forEach((panel, idx) => {
        const angle = (idx / totalItems) * 360;
        gsap.set(panel, { rotationY: angle, z: radius, transformOrigin: `50% 50% -${radius}px` });
      });

      gsap.to(stageRef.current, {
        rotationY: -activeIndex * (360 / totalItems),
        duration: 0.85,
        ease: 'power3.out',
        overwrite: 'auto',
      });

      panels.forEach((panel, idx) => {
        const diff = Math.abs((idx - activeIndex) % totalItems);
        const normalizedDiff = diff > totalItems / 2 ? totalItems - diff : diff;
        gsap.to(panel, {
          opacity: normalizedDiff === 0 ? 1 : normalizedDiff === 1 ? 0.35 : 0.08,
          scale: normalizedDiff === 0 ? 1 : 0.9,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });
    },
    { scope: containerRef, dependencies: [activeIndex, radius] }
  );

  const handleNext = () => setActiveIndex((prev) => prev + 1);
  const handlePrev = () => setActiveIndex((prev) => prev - 1);
  const getLoopIndex = (index) => ((index % totalItems) + totalItems) % totalItems;

  const handleSelectSlice = (targetIdx) => {
    const currentNormalized = getLoopIndex(activeIndex);
    let delta = targetIdx - currentNormalized;
    if (delta > totalItems / 2) delta -= totalItems;
    if (delta < -totalItems / 2) delta += totalItems;
    setActiveIndex((prev) => prev + delta);
  };

  const onPointerDown = (e) => { dragStartX.current = e.clientX; };
  const onPointerUp = (e) => {
    if (dragStartX.current === null) return;
    const deltaX = dragStartX.current - e.clientX;
    if (deltaX > 45) handleNext();
    if (deltaX < -45) handlePrev();
    dragStartX.current = null;
  };

  const arrowBtn =
    'w-11 h-11 flex items-center justify-center border-2 border-black bg-white text-black shadow-[3px_3px_0_0_#000] transition-all duration-200 hover:bg-yellow-300 hover:text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none';

  return (
    <section
      id="tech"
      className="py-20 sm:py-24 relative max-w-6xl mx-auto px-6 overflow-hidden select-none"
      ref={containerRef}
    >
      {/* Header */}
      <div className="tech-header mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mb-2">03 — Compétences</p>
          <h2 className="font-grotesk text-4xl sm:text-5xl font-bold text-black leading-tight">Core capabilities</h2>
          <div className="mt-3 h-2 w-24 bg-yellow-300 border-2 border-black" />
          <p className="text-black/70 text-sm mt-4 leading-relaxed">
            An interactive index of my full-stack engineering toolkit—spanning reactive client
            interfaces, production Laravel APIs, queue pipelines, and relational database design.
          </p>
        </div>
        <div className="text-right font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 hidden md:block space-y-1">
          <div>Deck // 3D cylinder</div>
          <div className="text-black font-medium">Module actif // 0{getLoopIndex(activeIndex) + 1}</div>
        </div>
      </div>

      {/* 3D cylinder */}
      <div
        className="relative w-full h-[460px] flex flex-col items-center justify-center cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{ perspective: '1200px' }}
      >
        <div
          ref={stageRef}
          className="w-full h-full relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {techCategories.map((category, index) => {
            const isCurrent = getLoopIndex(activeIndex) === index;
            return (
              <div
                key={index}
                className={`carousel-panel absolute p-6 sm:p-7 border-2 border-black bg-white transition-shadow duration-300 group ${
                  isCurrent ? 'shadow-[8px_8px_0_0_#000]' : 'shadow-[4px_4px_0_0_#000] pointer-events-none'
                }`}
                style={{ width: `${cardWidth}px`, backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-start justify-between gap-2 mb-6 border-b-2 border-black pb-3">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mb-1">
                      {category.badge}
                    </span>
                    <h3 className="font-grotesk text-lg font-bold text-black uppercase leading-tight">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] bg-yellow-300 text-black border border-black px-2 py-0.5 shrink-0">
                    M.0{index + 1}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                  {category.techs.map((tech, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 bg-yellow-300 border border-black shrink-0" />
                      <span className="font-mono text-xs text-black">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-4 relative z-30">
        <button onClick={handlePrev} className={arrowBtn} aria-label="Previous capabilities deck slice">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="flex gap-2">
          {techCategories.map((cat, index) => (
            <button
              key={index}
              onClick={() => handleSelectSlice(index)}
              aria-label={`Jump to ${cat.title}`}
              className={`h-2.5 border-2 border-black transition-all duration-300 ${
                getLoopIndex(activeIndex) === index ? 'w-7 bg-yellow-300' : 'w-2.5 bg-white hover:bg-yellow-200'
              }`}
            />
          ))}
        </div>

        <button onClick={handleNext} className={arrowBtn} aria-label="Next capabilities deck slice">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}