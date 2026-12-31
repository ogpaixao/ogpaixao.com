'use client';
import { useEffect, useState } from 'react';
import { languages } from '@/data/languages';

// Cumprimento que se escreve e se apaga em cada idioma do site: olá, hello, hola...
const hellos = languages.map((l) => l.hello);

export default function Greeting() {
  const [text, setText] = useState(hellos[0]);
  useEffect(() => {
    if (hellos.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0, n = hellos[0].length, erasing = true, t;
    const tick = () => {
      if (erasing) {
        n -= 1;
        if (n <= 0) { erasing = false; i = (i + 1) % hellos.length; n = 0; }
      } else {
        n += 1;
        if (n >= hellos[i].length) { erasing = true; setText(hellos[i]); t = setTimeout(tick, 1600); return; }
      }
      setText(hellos[i].slice(0, n));
      t = setTimeout(tick, erasing ? 60 : 110);
    };
    t = setTimeout(tick, 1600);
    return () => clearTimeout(t);
  }, []);
  return <>{text}<span className="cursor" /></>;
}
