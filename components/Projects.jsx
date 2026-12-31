'use client';
import Link from 'next/link';
import { sfx } from '@/lib/sfx';
import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section section--blue">
      <h2 className="h2">Projetos</h2>
      <div className="rows">
        {projects.map((p) => (
          <Link key={p.slug} href={`/${p.slug}/`} className="row" onMouseEnter={() => sfx.tick()} onClick={() => sfx.click()}>
            <div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
            </div>
            <span className="status">{p.status}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
