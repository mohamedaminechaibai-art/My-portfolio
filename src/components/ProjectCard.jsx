import React from 'react';
import { ExternalLink, Code2, Database, ShieldCheck } from 'lucide-react';

export default function ProjectCard({
  title,
  description,
  tech = [],
  highlights = [],
  status = 'Production',
  links = {},
  delay = 0,
  onOpenArchitecture,
}) {
  const linkBase =
    'flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-black px-2 py-2 border border-transparent transition-colors hover:bg-yellow-300 hover:text-black group/link';
  const arrow = 'opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200';

  return (
    <div
      className="flex flex-col h-full bg-white border-2 border-black p-6 shadow-[6px_6px_0_0_#000] transition-transform duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-grotesk text-xl font-bold text-black leading-tight">{title}</h3>
        {status && (
          <span className="shrink-0 font-mono text-[11px] px-2 py-0.5 border border-black bg-yellow-300 whitespace-nowrap">
            ● {status}
          </span>
        )}
      </div>

      <p className="text-black/70 text-sm mb-5 leading-relaxed">{description}</p>

      {highlights.length > 0 && (
        <ul className="space-y-1.5 mb-5 border-l-4 border-yellow-400 pl-3">
          {highlights.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-black/80">
              <ShieldCheck size={14} className="shrink-0 mt-0.5" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
        {tech.map((item, idx) => (
          <span key={idx} className="font-mono text-[11px] uppercase px-2 py-0.5 border border-black transition-colors hover:bg-yellow-300">
            {item}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-1 border-t-2 border-black pt-3">
        {links.demo && (
          <a href={links.demo} target="_blank" rel="noopener noreferrer" className={linkBase}>
            <span className="flex items-center gap-2"><ExternalLink size={14} /> Live application</span>
            <span className={arrow}>Launch →</span>
          </a>
        )}
        {links.repo && (
          <a href={links.repo} target="_blank" rel="noopener noreferrer" className={linkBase}>
            <span className="flex items-center gap-2"><Code2 size={14} /> Source repository</span>
            <span className={arrow}>View →</span>
          </a>
        )}
        {(links.architecture || onOpenArchitecture) && (
          <a
            href={links.architecture || '#architecture'}
            onClick={(e) => {
              if (onOpenArchitecture) {
                e.preventDefault();
                onOpenArchitecture();
              }
            }}
            className={linkBase}
          >
            <span className="flex items-center gap-2"><Database size={14} /> Architecture blueprint</span>
            <span className={arrow}>Open →</span>
          </a>
        )}
      </div>
    </div>
  );
}