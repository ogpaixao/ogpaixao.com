// O slug vira a URL (seudominio.com/slug). Minúsculo, sem acento, com hífen. Não mude depois de divulgar.
// Campos opcionais de cada projeto:
//   repo: 'usuario/repositorio' (GitHub, público)  -> botão "Ver código" na página do projeto
//   live: true -> o app do projeto roda em ogpaixao.com/<slug>/ (publicado em public_html/<slug>/, fora do build do portfólio).
//                 O portfólio então NÃO gera a página /<slug>/ e os links levam direto ao app.
// Enquanto o app não está no ar (live ausente ou false), /<slug>/ mostra a página do projeto gerada aqui.
// Projeto privado ou comercial: deixe repo vazio e live false (ou publique só uma versão demonstrativa).

const all = [
  { slug: 'signal-ai', title: 'signalAI', summary: 'Descrição em breve.', stack: [], status: 'Em breve' },
  { slug: 'the-first-day', title: 'The First Day', summary: 'Descrição em breve.', stack: [], status: 'Em breve' },
  {
    slug: 'dudd', title: 'Dudd', status: 'Freelance', show: false, // oculto por enquanto (vai virar um app demonstrativo)
   
    summary: 'Backend de e-commerce para os mercados brasileiro e global, feito do zero.',
    stack: ['NestJS', 'TypeScript', 'MySQL', 'TypeORM', 'Redis', 'GitHub Actions'],
    highlights: [
      'Backend desenvolvido do zero em NestJS, TypeScript e MySQL (TypeORM).',
      'Camada de pagamentos com Strategy Pattern, integrando Mercado Pago e PayPal.',
      'Cache e filas com Redis/Bull e proteções baseadas em OWASP.',
      'Observabilidade (OpenTelemetry, Prometheus, Grafana, Jaeger) e CI/CD com GitHub Actions.',
    ],
  },
  {
    slug: 'tea-cuidar', title: 'TEA Cuidar', status: 'TCC', show: false, // oculto por enquanto
   
    summary: 'API de apoio a pais de crianças autistas e com deficiência (TCC, em equipe).',
    stack: ['NestJS', 'Drizzle', 'MySQL'],
    highlights: [
      'Backend com 20 módulos, a partir da modelagem relacional do domínio.',
      'Registros protegidos contra acesso indevido (BOLA/IDOR), validando a propriedade do recurso no banco.',
      'Download de documentos médicos restrito a rotas autenticadas, sem pasta pública.',
    ],
  },
];

// Só os projetos apresentáveis aparecem no site (terminal e páginas). Para exibir outro, apague o show: false dele.
export const projects = all.filter((p) => p.show !== false);
