'use client';
import { Component, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { site } from '@/data/site';
import { sfx } from '@/lib/sfx';
import Greeting from './Greeting';
import MarkerTitle from './MarkerTitle';

// A cena 3D só é carregada se a figura estiver ligada (site.features.figure em data/site.js).
const Scene = dynamic(() => import('./Scene'), { ssr: false });

// Se o WebGL falhar, a imagem estática de fallback continua visível.
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Hero() {
  const showFigure = site.features.figure; // foto + cartoon (WebGL)
  const marker = site.features.marker; // título escrito à mão sobre jornal
  const root = useRef(null);
  const progress = useRef(0); // 0 = foto, 1 = cartoon (lido pela cena a cada frame)
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!showFigure) return;
    const el = root.current;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress.current = 1; // sem animação: mostra direto o cartoon
      return () => io.disconnect();
    }
    let last = 0;
    const onScroll = () => {
      const max = el.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-el.getBoundingClientRect().top / max, 0), 1);
      sfx.scrub(p, p - last);
      last = p;
      progress.current = p;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [showFigure]);

  // Holofote que segue o ponteiro: a variável CSS --mx/--my alimenta o gradiente do .hero__sticky::after
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} id="top" className={`hero${showFigure ? '' : ' hero--static'}${marker ? ' hero--paper' : ''}`} data-tone={marker ? 'light' : undefined}>
      <div className="hero__sticky" onPointerMove={spot}>
        {marker ? (
          <MarkerTitle />
        ) : (
          <h1 className="hero__title hero__title--fill" aria-label={site.name}>
            <span>{site.first}</span>
            <span>{site.last}</span>
          </h1>
        )}
        {showFigure && (
          <>
            <img className={`hero__fallback${ready ? ' is-hidden' : ''}`} src="/me-toon.webp" alt="" />
            <div className="hero__canvas" aria-hidden="true">
              <Boundary>
                <Scene progress={progress} active={active} onReady={() => setReady(true)} />
              </Boundary>
            </div>
          </>
        )}
        {/* Camadas do título, de trás para frente: sombra (azul escuro, deslocada), h1 (preenchido e brilhante), figura e, por cima dela, o contorno (só borda). */}
        {!marker && (
          <p className="hero__title hero__title--shadow" aria-hidden="true">
            <span>{site.first}</span>
            <span>{site.last}</span>
          </p>
        )}
        {showFigure && !marker && (
          <p className="hero__title hero__title--line" aria-hidden="true">
            <span>{site.first}</span>
            <span>{site.last}</span>
          </p>
        )}
        <p className="hero__tl mono">{site.handle}:~$ echo <Greeting /></p>
        <div className="hero__bl">
          <p className="hero__name">Portfólio</p>
          <p>{site.role}<br />{site.focus}</p>
        </div>
        <p className="hero__br">Role para baixo</p>
      </div>
    </section>
  );
}
