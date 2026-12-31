'use client';
import { useEffect, useRef, useState } from 'react';
import { languages } from '@/data/languages';
import { site } from '@/data/site';
import { sfx } from '@/lib/sfx';

// "Sobre mim" como janela de terminal. Todos os textos ficam no HTML (painéis inativos só ficam ocultos),
// e a animação de digitação só roda depois de uma troca de idioma, então buscadores e leitores de tela veem o texto completo.
export default function About() {
  const [active, setActive] = useState(languages[0].code);
  const [typed, setTyped] = useState(null); // null = texto completo
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const select = (code) => {
    setActive(code);
    sfx.tab();
    clearInterval(timer.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(null); return; }
    const total = languages.find((l) => l.code === code).text.length;
    let n = 0;
    setTyped(0);
    timer.current = setInterval(() => {
      n += 1;
      if (n % 4 === 0) sfx.tick();
      if (n >= total) { clearInterval(timer.current); setTyped(null); } else setTyped(n);
    }, 22);
  };

  return (
    <section id="about" className="section section--light">
      <div className="term">
        <div className="term__bar">
          <span className="term__dot" /><span className="term__dot" /><span className="term__dot" />
          <h2 className="term__title mono">sobre-mim — {site.handle}</h2>
        </div>
        <div className="term__body mono">
          <p className="term__line"><span className="term__ps">$</span> whoami</p>
          <p className="term__out">{site.name}, {site.role}</p>
          <div className="term__line">
            <span className="term__ps">$</span> lang --set
            <span role="tablist" aria-label="Idioma" className="term__tabs">
              {languages.map((l) => (
                <button key={l.code} type="button" role="tab" id={`tab-${l.code}`} aria-controls={`panel-${l.code}`}
                  aria-selected={active === l.code} aria-label={l.name} lang={l.code} className="tab" onClick={() => select(l.code)}>
                  {l.code}
                </button>
              ))}
            </span>
          </div>
          {languages.map((l) => {
            const typing = l.code === active && typed !== null;
            return (
              <div key={l.code} role="tabpanel" id={`panel-${l.code}`} aria-labelledby={`tab-${l.code}`} lang={l.code} hidden={active !== l.code} className="panel">
                <p>{typing ? l.text.slice(0, typed) : l.text}{typing && <span className="cursor" />}</p>
                {l.level && <p className="term__out">nível: {l.level}</p>}
              </div>
            );
          })}
          <p className="term__line"><span className="term__ps">$</span><span className="cursor" /></p>
        </div>
      </div>
    </section>
  );
}
