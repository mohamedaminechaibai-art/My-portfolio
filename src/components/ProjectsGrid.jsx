import React, { useRef } from 'react';
import ProjectCard from './ProjectCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projectsData = [
  
  {
    id: 1, // update ID to match the next number in your array
    title: 'Air Agency',
    description:
      'Modern travel web application featuring flight search and comparison, worldwide destination browsing, and comprehensive booking services for hotels, packages, and visas.',
    tech: ['React 18', 'React Router', 'Vite', 'JavaScript', 'CSS3'],
    links: {
      demo: 'https://airlyne.vercel.app',
      repo: 'https://github.com/mohamedaminechaibai-art', // replace with your exact repo URL if available
      architecture: '#',
    },
  },
  {
    id: 8, // update ID to match the next number in your array
    title: 'Gym Management System',
    description:
      'Full-stack PHP and MySQL gym administration platform for managing member registrations, subscription plans, attendance tracking, and database records.',
    tech: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    links: {
      demo: '#',
      repo: 'https://github.com/mohamedaminechaibai-art/gym-database',
      architecture: '#',
    },
  },
  {
    id: 2, // update ID to match the next number in your array
    featured: true, // Use this flag in your card component to trigger the special gold/luxury styling
    badge: '★ Flagship Project',
    title: 'Élégance — Eau de Parfum',
    description:
      'Bespoke luxury fragrance e-commerce experience featuring dynamic Pour Homme & Pour Femme theme switching, day/night modes, custom AI-crafted product imagery, and a full-stack Laravel & MySQL checkout system.',
    tech: ['Laravel', 'Vue.js', 'React', 'Tailwind CSS', 'MySQL'],
    links: {
      demo: 'https://elegance-parfum-production.up.railway.app/',
      repo: 'https://github.com/mohamedaminechaibai-art/elegance-parfum',
      architecture: '#',
    },
  },
  {
    id: 3, // update ID to match the next number in your array
    title: 'Memory Match — Cards Game',
    description:
      'Interactive browser-based memory card game featuring 3D CSS flip animations, three difficulty modes, Fisher-Yates shuffling, a live timer, and persistent localStorage high scores.',
    tech: ['JavaScript', 'Tailwind CSS', 'CSS3', 'HTML5'],
    links: {
      demo: 'https://memorygame-six-mu.vercel.app',
      repo: 'https://github.com/mohamedaminechaibai-art', // replace with your exact repo URL if available
      architecture: '#',
    },
  },
  {
    id: 4, // update ID to match the next number in your array
    title: 'Library Management System',
    description:
      'Full-stack PHP and MySQL library platform with a Tailwind CSS dashboard for tracking book inventory, student loans, and real-time availability and returns.',
    tech: ['PHP', 'MySQL', 'Tailwind CSS', 'HTML5'],
    links: {
      demo: '#',
      repo: 'https://github.com/mohamedaminechaibai-art/Library_system',
      architecture: '#',
    },
  },
  {
    id: 6, // update ID to match the next number in your array
    title: 'Product Store Backend',
    description:
      'Laravel and MySQL e-commerce backend and admin dashboard featuring full product CRUD operations, category management, image uploads, and RESTful API endpoints.',
    tech: ['Laravel', 'PHP', 'Blade', 'MySQL'],
    links: {
      demo: '#',
      repo: 'https://github.com/mohamedaminechaibai-art/product-store-backende',
      architecture: '#',
    },
  },
  
];

export default function ProjectsGrid() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const loopTween = useRef(null);

  useGSAP(() => {
    gsap.from('.projects-header-wrapper', {
      scrollTrigger: { trigger: '.projects-header-wrapper', start: 'top 85%', toggleActions: 'play none none none' },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.from('.projects-loop-container', {
      scrollTrigger: { trigger: '.projects-loop-container', start: 'top 80%', toggleActions: 'play none none none' },
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power2.out',
    });

    // Endless loop (skipped when the visitor prefers reduced motion)
    const track = trackRef.current;
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scrollWidth = track.scrollWidth / 2;
    loopTween.current = gsap.to(track, {
      x: `-=${scrollWidth}`,
      duration: 25,
      ease: 'none',
      repeat: -1,
      modifiers: { x: gsap.utils.unitize((x) => parseFloat(x) % scrollWidth) },
    });
  }, { scope: containerRef });

  const handleMouseEnter = () => {
    if (loopTween.current) gsap.to(loopTween.current, { timeScale: 0, duration: 0.5, ease: 'power2.out' });
  };
  const handleMouseLeave = () => {
    if (loopTween.current) gsap.to(loopTween.current, { timeScale: 1, duration: 0.5, ease: 'power2.out' });
  };

  const duplicatedProjects = [...projectsData, ...projectsData];

  return (
    <section id="projects" className="py-20 sm:py-24 relative overflow-hidden select-none" ref={containerRef}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 projects-header-wrapper mb-12 flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mb-2">02 — Projets</p>
          <h2 className="font-grotesk text-4xl sm:text-5xl font-bold text-black leading-tight">Featured work</h2>
          <div className="mt-3 h-2 w-24 bg-yellow-300 border-2 border-black" />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 mt-4">
            Survoler = pause // cliquer pour ouvrir
          </p>
        </div>
        <div className="text-right font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 hidden md:block space-y-1">
          <div>Pipeline // loop actif</div>
          <div className="text-black font-medium">Total // 0{projectsData.length}</div>
        </div>
      </div>

      {/* Loop track */}
      <div
        className="projects-loop-container w-full overflow-hidden relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="absolute top-0 left-0 h-full w-12 sm:w-20 bg-gradient-to-r from-[#f8f9fc] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-12 sm:w-20 bg-gradient-to-l from-[#f8f9fc] to-transparent z-20 pointer-events-none" />

        <div ref={trackRef} className="flex gap-8 w-max px-6 py-6">
          {duplicatedProjects.map((project, idx) => (
            <div key={`${project.id}-${idx}`} className="w-[300px] sm:w-[400px] shrink-0 flex-none">
              <ProjectCard
                title={project.title}
                description={project.description}
                tech={project.tech}
                links={project.links}
                delay={0}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}