'use client';
import { site } from '@/data/site';
import { socialIcons } from '@/data/socialIcons';
import { sfx } from '@/lib/sfx';

export default function SocialLinks() {
  return (
    <div className="links">
      {site.links.map((l, i) => (
        <a key={l.href} className="social" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}
          onMouseEnter={() => sfx.note(i * 3)} onClick={() => sfx.click()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={socialIcons[l.icon]} fill="currentColor" /></svg>
        </a>
      ))}
    </div>
  );
}
