'use client';
import { skills } from '@/data/cv';
import { techIcons } from '@/data/techIcons';
import { sfx } from '@/lib/sfx';

// Todas as tecnologias de data/cv.js (skills) viram cartas no anel. Para mudar a lista, edite lá.
const techs = Object.entries(skills).flatMap(([cat, items]) => items.map((name) => ({ cat: cat.split('_')[0], name })));
const loop = [...techs, ...techs]; // 32 cartas: o anel fica grande o bastante para o arco passar dos dois lados da tela
const MONO = { SQL: 'SQL', TypeORM: 'ORM' }; // monograma para quem não tem logo

function Logo({ name, className }) {
  const d = techIcons[name];
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {d ? <path d={d} fill="currentColor" /> : <text x="12" y="15.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="currentColor">{MONO[name] || name.slice(0, 3).toUpperCase()}</text>}
    </svg>
  );
}

export default function TechRing() {
  return (
    <section id="stack" className="stacksec">
      <div className="section stack__head">
        <h2 className="h2">Tecnologias</h2>
      </div>
      <div className="stack" aria-hidden="true" style={{ '--n': loop.length }}>
        <div className="stack__ring">
          {loop.map((t, i) => (
            <div key={i} className="tech" style={{ '--i': i }} onMouseEnter={() => sfx.note(i)}>
              <div className="tech__top mono">
                <span>{t.cat}</span>
                <span className="tech__dot" />
              </div>
              <div className="tech__logo">
                <Logo name={t.name} className="lg lg--base" />
                <Logo name={t.name} className="lg lg--c" />
                <Logo name={t.name} className="lg lg--b" />
                <span className="tech__streak" />
              </div>
              <span className="tech__name mono">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
      <ul className="sr-only">{techs.map((t) => <li key={t.name}>{t.name}</li>)}</ul>
    </section>
  );
}
