# Portfólio (Next.js + Three.js)

## Rodar localmente
    npm install
    npm run dev          # http://localhost:3000

## Publicar na Hostinger
    npm run build        # gera a pasta out/
Envie o conteúdo de `out/` (inclusive o `.htaccess`) para `public_html` pelo Gerenciador de Arquivos ou FTP.

## O que editar
- `data/site.js`: nome, e-mail, links e URL do domínio.
- `data/projects.js`: projetos. O `slug` vira a URL (`/signal-ai`). Não mude depois de divulgar.
- `data/languages.js`: idiomas e textos do "Sobre mim".
- `public/me-photo.webp` e `public/me-toon.webp`: já vêm com a sua foto recortada e uma versão cartoon provisória. Para trocar o cartoon pelo seu desenho, mantenha o mesmo enquadramento, a mesma pose, fundo transparente e proporção 3:4 (960x1280).

## Projetos em caminhos (ogpaixao.com/projeto)
Cada projeto roda em um caminho do domínio principal, por exemplo `ogpaixao.com/signal-ai`.
1. Enquanto o app não está pronto, o portfólio gera a página `/signal-ai/` (descrição, tecnologias, botão "Ver código" se houver `repo`).
2. Quando o app estiver no ar, marque `live: true` em `data/projects.js` e rode o build do portfólio de novo: o portfólio deixa de gerar `/signal-ai/` e o app assume esse caminho.
3. Publique o app em `public_html/signal-ai/`. Ele precisa ser construído com esse caminho como base (Vite: `base: '/signal-ai/'`; Next: `basePath: '/signal-ai'`; React Router: `basename`).
4. Ao enviar o portfólio, use "sobrescrever" e nunca "espelhar/apagar o que não existe localmente", para não apagar as pastas dos apps.
5. Rotas internas do app (SPA): coloque em `public_html/signal-ai/.htaccess`:
       RewriteEngine On
       RewriteBase /signal-ai/
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule . /signal-ai/index.html [L]
6. APIs (NestJS etc.) não rodam em um caminho da hospedagem compartilhada. Hospede a API fora (Render, Railway, Fly) ou em uma VPS com Nginx, e libere o CORS apenas para `https://ogpaixao.com`. Em VPS dá para mapear `/signal-ai/api` para a API.
7. Segurança: todos os apps dividem a mesma origem (`ogpaixao.com`), então não há isolamento entre eles. Use nomes de cookie e chaves de localStorage com prefixo do projeto, cookies com `Path=/signal-ai`, sem service workers com escopo `/`, e CSP própria em cada app. Nunca versione `.env`; use chaves de sandbox nas demos.
8. Dudd: publique só a versão demonstrativa (dados de exemplo, pagamentos em sandbox). A comercial fica fora do portfólio.
