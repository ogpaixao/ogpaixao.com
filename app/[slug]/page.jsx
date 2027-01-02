import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';

export const dynamicParams = false;
// Projetos com live: true são o próprio app em /<slug>/, então o portfólio não gera página para eles.
export const generateStaticParams = () => projects.filter((p) => !p.live).map((p) => ({ slug: p.slug }));

const find = (slug) => projects.find((p) => p.slug === slug);

export function generateMetadata({ params }) {
  const p = find(params.slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default function Project({ params }) {
  const p = find(params.slug);
  if (!p) notFound();
  return (
    <main className="section">
      <Link className="back" href="/">Voltar ao início</Link>
      <p className="status">{p.status}</p>
      <h1 className="h2">{p.title}</h1>
      <p className="lead">{p.summary}</p>
      {p.stack.length > 0 && (
        <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      )}
      {p.repo && (
        <p className="actions">
          <a className="btn" href={`https://github.com/${p.repo}`} target="_blank" rel="noopener noreferrer">Ver código</a>
        </p>
      )}
      {p.highlights?.length > 0 && (
        <ul className="bullets">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      )}
    </main>
  );
}
