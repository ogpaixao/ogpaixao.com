// Dados do site: contato, links, cargo e domínio.
// Cada projeto fica em um caminho do domínio: ogpaixao.com/signal-ai.
const domain = 'ogpaixao.com';
export const site = {
  name: 'Guilherme Paixão',
  first: 'Guilherme',
  last: 'Paixão',
  // figure: foto + cartoon do hero (WebGL). Mude para true para reativar: o código e as imagens continuam no projeto.
  // marker: título escrito à mão (Permanent Marker) sobre jornal; false volta ao título em neon.
  features: { figure: false, marker: true },
  handle: 'guilherme@portfolio',
  role: 'Desenvolvedor Full Stack',
  focus: 'Migrando para Cibersegurança',
  location: 'São Paulo, SP',
  domain,
  url: `https://${domain}`,
  email: 'guilhermefmp.gfmp@gmail.com',
  links: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/ogpaixao' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/ogpaixao' },
  ],
};