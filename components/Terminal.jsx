'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { languages } from '@/data/languages';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import { now } from '@/data/now';
import { skills, education, awards } from '@/data/cv';
import { sfx } from '@/lib/sfx';

const codes = languages.map((l) => l.code).join(', ');
const PREFIX = 'lang --set '; // comando já digitado, esperando o argumento (editável: dá para apagar e usar outros comandos)
const blocks = [['formacao.txt', education], ['premios.txt', awards], ['agora.txt', now]];
// skills.json com cada lista numa linha só
const skillsJson = `{\n${Object.entries(skills).map(([k, v]) => `  "${k}": ${JSON.stringify(v).replace(/,/g, ', ')}`).join(',\n')}\n}`;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Terminal em largura total: o prompt `lang --set` espera (cursor piscando) até o visitante escolher um idioma.
// Depois disso, o texto "sobre" é digitado e os projetos são listados como saída de `ls`.
export default function Terminal() {
  const [lang, setLang] = useState(null); // idioma escolhido (null = aguardando)
  const [value, setValue] = useState(PREFIX);
  const [error, setError] = useState('');
  const [lines, setLines] = useState([]); // saída de comandos extras (help, play...)
  const [typed, setTyped] = useState(null); // caracteres já digitados do texto (null = completo)
  const [shown, setShown] = useState(0); // projetos já listados
  const chosen = useRef(null);
  const timer = useRef(null);
  const input = useRef(null);

  const run = (code, instant = false) => {
    clearInterval(timer.current);
    chosen.current = code;
    setLang(code); setValue(PREFIX); setError(''); setLines([]);
    const text = languages.find((l) => l.code === code).text;
    if (instant || reduced()) { setTyped(null); setShown(projects.length); return; }
    setTyped(0); setShown(0);
    const step = Math.max(1, Math.ceil(text.length / 180)); // textos longos são digitados mais rápido (cerca de 4 s no total)
    let n = 0, t = 0;
    timer.current = setInterval(() => {
      n += step; t += 1;
      if (t % 3 === 0) sfx.note(Math.floor(Math.random() * 8));
      if (n < text.length) { setTyped(n); return; }
      clearInterval(timer.current); setTyped(null);
      let k = 0;
      timer.current = setInterval(() => {
        k += 1; sfx.note(k * 2); setShown(k);
        if (k >= projects.length) clearInterval(timer.current);
      }, 220);
    }, 22);
  };

  // Quem chega por "Projetos" (menu ou #projects) sem ter escolhido idioma recebe o padrão, sem animação.
  useEffect(() => {
    const auto = () => { if (!chosen.current) run(languages[0].code, true); };
    if (window.location.hash === '#projects') auto();
    window.addEventListener('term:projects', auto);
    return () => { window.removeEventListener('term:projects', auto); clearInterval(timer.current); };
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const raw = value.trim();
    if (!raw || raw === PREFIX.trim()) return;
    const words = raw.toLowerCase().split(/\s+/);
    const cmd = words.join(' ');
    setError(''); setLines([]);
    const out = (arr) => { setLines(arr); setValue(PREFIX); };
    if (cmd === 'help') { sfx.tab(); return out(['comandos:', '  lang --set <' + codes.replace(/, /g, '|') + '>   escolhe o idioma', '  play                     toca a assinatura sonora', '  sudo hire guilherme      abre o contato']); }
    if (cmd === 'play') { sfx.jingle(); return out(['♪ assinatura sonora (ligue o som no menu para ouvir)']); }
    if (cmd === 'sudo hire guilherme' || cmd === 'hire') {
      sfx.jingle();
      out(['[sudo] senha para visitante: ********', 'permissão concedida. abrindo contato...']);
      setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 900);
      return;
    }
    const arg = words[words.length - 1]; // aceita "lang --set pt", "lang pt" ou só "pt"
    const l = languages.find((x) => x.code === arg || x.name.toLowerCase() === arg);
    if (!l || (words[0] !== 'lang' && words.length > 1)) { setError(`comando não encontrado: ${raw}. Digite help ou escolha um idioma (${codes}).`); setValue(PREFIX); return; }
    sfx.tab(); run(l.code);
  };

  const current = languages.find((l) => l.code === lang);
  const typing = current && typed !== null;
  // Cópia em HTML de todo o conteúdo, para quem não executa JavaScript (noscript) e para buscadores.
  const fallback = (
    <>
      {languages.map((l) => <p key={l.code} lang={l.code} className="term__text">{l.text}</p>)}
      {projects.map((p) => <p key={p.slug}><a href={`/${p.slug}/`}>{p.slug}/</a> {p.summary}</p>)}
    </>
  );

  return (
    <section id="about" className="termsec">
      <div className="term__bar">
        <span className="term__dot" /><span className="term__dot" /><span className="term__dot" />
        <h2 className="term__title">sobre-mim — {site.handle}</h2>
      </div>
      <div className="term__body">
        <p className="term__line"><span className="term__ps">$</span> whoami</p>
        <p className="term__out">{site.name}, {site.role} | {site.focus}</p>
        {current && (
          <>
            <p className="term__line"><span className="term__ps">$</span> lang --set {current.code}</p>
            {current.level && <p className="term__out">nível: {current.level}</p>}
            <p className="term__line"><span className="term__ps">$</span> cat sobre.txt</p>
            <p className="term__text" lang={current.code}>
              {typing ? current.text.slice(0, typed) : current.text}
              {typing && <span className="cursor" />}
            </p>
          </>
        )}
        <div id="projects" />
        {current && !typing && (
          <>
            <p className="term__line"><span className="term__ps">$</span> ls projetos/</p>
            <div className="term__ls">
              {projects.slice(0, shown).map((p, i) => { const Item = p.live ? 'a' : Link; return (
                <Item key={p.slug} href={`/${p.slug}/`} className="term__entry" onMouseEnter={() => sfx.note(i * 2)} onClick={() => sfx.click()}>
                  <span className="term__perm">drwxr-xr-x</span>
                  <span className="term__name">{p.slug}/</span>
                  <span className="term__desc">{p.status}. {p.summary}{p.live ? ' [online]' : ''}</span>
                </Item>
              ); })}
            </div>
            {shown >= projects.length && (
              <>
                {blocks.map(([file, items]) => (
                  <div key={file}>
                    <p className="term__line"><span className="term__ps">$</span> cat {file}</p>
                    <ul className="term__now">{items.map((t) => <li key={t}>- {t}</li>)}</ul>
                  </div>
                ))}
                <p className="term__line"><span className="term__ps">$</span> cat skills.json</p>
                <pre className="term__json">{skillsJson}</pre>
              </>
            )}
          </>
        )}
        {!typing && (
          <form className="term__line term__prompt" onSubmit={submit} onClick={() => input.current?.focus()}>
            <span className="term__ps">$</span>
            <span className="term__typed">{value}<span className="cursor" /></span>
            <input ref={input} className="term__input" value={value} maxLength={40} onChange={(e) => { setValue(e.target.value); sfx.note(e.target.value.length * 2); }}
              aria-label={`Terminal: complete o comando com ${codes} (ou digite help) e pressione Enter`} autoComplete="off" autoCapitalize="off" spellCheck={false} />
          </form>
        )}
        {error && <p className="term__err" role="alert">{error}</p>}
        {lines.map((t, i) => <p key={i} className="term__out">{t}</p>)}
        <p className="term__hint">
          dica: complete o comando com {codes} e pressione Enter, clique ou digite help:
          {languages.map((l) => (
            <button key={l.code} type="button" className="tab" aria-label={l.name} onClick={() => { sfx.tab(); run(l.code); }}>{l.code}</button>
          ))}
        </p>
        <noscript>{fallback}</noscript>
        <div hidden>{fallback}</div>
      </div>
    </section>
  );
}
