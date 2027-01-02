import Hero from '@/components/Hero';
import Terminal from '@/components/Terminal';
import TechRing from '@/components/TechRing';
import Certificates from '@/components/Certificates';
import { site } from '@/data/site';

export default function Home() {
  return (
    <main>
      <Hero />
      <Terminal />
      <TechRing />
      <Certificates />
      <section id="contact" className="section">
        <h2 className="h2">Contato</h2>
        <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
        <p className="links">
          {site.links.map((l) => (
            <a key={l.href} href={l.href} rel="noopener noreferrer" target="_blank">{l.label}</a>
          ))}
        </p>
      </section>
      <footer className="foot mono">
        <p>© 2026 {site.name} · {site.location}. Feito com Next.js, three.js e IA.</p>
        <p>dica: tente digitar <b>help</b> no terminal.</p>
      </footer>
    </main>
  );
}
