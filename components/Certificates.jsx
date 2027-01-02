import { courses, certificates } from '@/data/certificates';

function List({ cmd, items }) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="list__title mono">$ ls {cmd}/</h3>
      <ul className="certs">
        {items.map((it, i) => (
          <li key={i} className="cert">
            <span className="cert__year mono">{it.year || '—'}</span>
            <div>
              <h4 className="cert__title">{it.title}</h4>
              <p className="cert__issuer">{it.sub}</p>
            </div>
            <div className="cert__end">
              {it.meta && <span className="cert__tag mono">{it.meta}</span>}
              {it.url && <a className="cert__link" href={it.url} target="_blank" rel="noopener noreferrer">ver credencial</a>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Certificates() {
  if (!courses.length && !certificates.length) return null;
  return (
    <section id="courses" className="section">
      <h2 className="h2">{certificates.length ? 'Cursos e certificados' : 'Cursos'}</h2>
      <div className="lists">
        <List cmd="cursos" items={courses.map((c) => ({ ...c, sub: c.provider, meta: c.hours }))} />
        <List cmd="certificados" items={certificates.map((c) => ({ ...c, sub: c.issuer }))} />
      </div>
    </section>
  );
}
