import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// ── SVG Icons ───────────────────────────────────────────────────────────────
const IconInstagram = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconGithub = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.603-3.369-1.34-3.369-1.34-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const IconEmail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <polyline points="2,4 12,13 22,4" />
  </svg>
);

const IconLinkedIn = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────

export default function Layout({ children }) {
  const layoutRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useGSAP(
    () => {
      gsap.from('.layout-header', {
        y: -80,
        opacity: 0,
        duration: 0.8,
        ease: 'power4.out',
        clearProps: 'transform, opacity',
      });

      gsap.from('.layout-footer', {
        scrollTrigger: { trigger: '.layout-footer', start: 'top 90%', toggleActions: 'play none none none' },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform, opacity',
      });
    },
    { scope: layoutRef }
  );

  const navItems = [
    { label: 'Start', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#tech' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'Instagram', icon: <IconInstagram />, url: 'https://instagram.com/mohammed_.ch' },
    { name: 'GitHub', icon: <IconGithub />, url: 'https://github.com/mohamedaminechaibai-art' },
    { name: 'Email', icon: <IconEmail />, url: 'mailto:mohamedaminechaibai@gmail.com' },
    {
      name: 'LinkedIn',
      icon: <IconLinkedIn />,
      url: 'https://www.linkedin.com/in/mohamed-amin-chaibai-939b13392/?locale=ar',
    },
  ];

  const navLink =
    'px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-black border-2 border-transparent transition-all duration-150 hover:border-black hover:bg-yellow-300 hover:shadow-[3px_3px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5';

  return (
    <div className="min-h-dvh relative overflow-x-hidden text-black flex flex-col" ref={layoutRef}>
      {/* ── Navbar ───────────────────────────────────────────────────────── */}
      <header className="layout-header sticky top-0 z-50 border-b-2 border-black bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
          <a
            href="#hero"
            className="group inline-flex items-center gap-1.5 font-grotesk text-xl sm:text-2xl font-bold tracking-tight bg-yellow-300 text-black border-2 border-black px-3 py-1 shadow-[3px_3px_0_0_#000] transition-all duration-150 hover:bg-black hover:text-yellow-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#facc15] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            <span>MA</span>
            <span className="inline-block w-2 h-2 bg-black group-hover:bg-yellow-300 transition-colors" />
            <span>DEV</span>
          </a>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className={navLink}>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 border-2 border-black bg-white text-black flex items-center justify-center cursor-pointer shadow-[3px_3px_0_0_#000] transition-all duration-150 hover:bg-yellow-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t-2 border-black bg-white px-5 py-3 flex flex-col gap-1.5">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className={`${navLink} py-3`}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ── Page content ─────────────────────────────────────────────────── */}
      <main className="max-w-6xl w-full mx-auto relative z-10 flex-grow">{children}</main>

      {/* ── Footer (social links) ────────────────────────────────────────── */}
      <footer
        id="social"
        className="layout-footer mt-16 relative z-10 flex flex-col items-center px-5 sm:px-6 py-14 sm:py-16 border-t-2 border-black bg-white select-none"
      >
        <div className="mb-7 inline-flex items-center gap-2.5 px-3 py-1.5 border-2 border-black bg-yellow-300 font-mono text-[11px] uppercase tracking-[0.18em] shadow-[3px_3px_0_0_#000]">
          <span className="w-2 h-2 bg-black animate-pulse" />
          <span>Open to partnership &amp; freelance projects</span>
        </div>

        <div className="text-center max-w-2xl mb-10">
          <h2 className="font-grotesk text-3xl sm:text-4xl font-bold text-black mb-3 leading-tight">
            So... I&apos;m ready. Are you?
          </h2>
          <div className="mx-auto h-2 w-24 bg-yellow-300 border-2 border-black mb-4" />
          <p className="text-black/70 text-sm sm:text-base">
            Let&apos;s build something great together — pick a way to reach me.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 w-full max-w-4xl mb-12">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target={link.url.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.url.startsWith('mailto:') ? undefined : 'noreferrer'}
              className="flex items-center justify-center gap-2.5 min-h-[48px] px-4 py-3 border-2 border-black bg-white text-black font-mono text-[11px] uppercase tracking-[0.18em] shadow-[4px_4px_0_0_#000] transition-all duration-150 hover:bg-yellow-300 hover:text-black hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
            >
              <span className="shrink-0">{link.icon}</span>
              <span>{link.name}</span>
            </a>
          ))}
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/60 flex items-center gap-1.5">
          <span>Crafted with</span>
          <span role="img" aria-label="coffee" className="text-base leading-none">☕</span>
          <span>by MA &bull; 2027</span>
        </div>
      </footer>
    </div>
  );
}