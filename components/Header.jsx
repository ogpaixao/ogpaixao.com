'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { sfx } from '@/lib/sfx';
import SoundToggle from './SoundToggle';

const nav = [
  { href: '/#about', label: 'Sobre' },
  { href: '/#projects', label: 'Projetos' },
  { href: '/#courses', label: 'Cursos' },
  { href: '/#contact', label: 'Contato' },
];

export default function Header() {
  const pathname = usePathname();
  const [tone, setTone] = useState('dark'); // 'dark' = sobre azul, 'light' = sobre faixa branca

  // Observa qual faixa está embaixo do header e troca o tom do vidro para manter o contraste.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setTone(e.target.dataset.tone === 'light' ? 'light' : 'dark');
        }),
      { rootMargin: '-24px 0px -92% 0px' }
    );
    document.querySelectorAll('.hero, .section, .termsec').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className="glass" data-tone={tone}>
      <Link href="/#top" className="glass__brand">{site.first}</Link>
      <nav aria-label="Principal" className="glass__nav">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} onMouseEnter={() => sfx.tick()} onClick={() => { sfx.click(); if (n.href === '/#projects') window.dispatchEvent(new Event('term:projects')); }}>
            {n.label}
          </Link>
        ))}
      </nav>
      <SoundToggle />
    </header>
  );
}
