# Henrique Rodrigues — Portfólio

React, Vite, TypeScript e CSS. A identidade HR usa Sora nos pesos 400, 500 e 600, azul-petróleo, cinza mineral e branco. Inclui a página inicial, cinco estudos de caso e a página 404.

## Executar

Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

O Vite informa o endereço local. Para produção:

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

## Atualizar conteúdo

- `src/data/site.ts`: e-mail, LinkedIn, currículo e domínio definitivo. Campos vazios ficam ocultos. A adição de e-mail habilita o link direto de contato.
- `src/data/projects.ts`: catálogo, conteúdo, capturas e links dos estudos de caso. Novos projetos podem ser adicionados à mesma estrutura.
- `src/styles.css`: identidade, componentes compartilhados e estudos de caso.
- `src/home.css`: composição editorial da Home e adaptações para tablet e celular.
- `src/pages/CaseStudy.tsx`: estrutura reutilizável dos estudos de caso.

Os arquivos `hr-monograma*.png` em `public/images/` usam a camada «Monograma · Preto — original aprovado» do PSD fornecido, nas versões azul-petróleo e branca. Os três pesos da Sora são servidos em WOFF2 pelo próprio site, com a licença OFL em `public/fonts/`.

A foto fornecida foi apenas redimensionada e comprimida em WebP. A captura real do ALGORIX veio do [repositório do projeto](https://github.com/Henri-7/ALGORIX/blob/main/docs/identidade-evidencias/home-desktop.jpg).

A captura da Barbearia Elite foi obtida do site publicado. Seu estudo de caso usa informações do [repositório público](https://github.com/Henri-7/site-barbeiro), sem expor links do GitHub na interface do portfólio.

O NeuroLab Digital usa uma captura real do [site publicado](https://neurolab-digital.vercel.app/), indicado pelo usuário. Os recursos foram conferidos na Home e no laboratório públicos; React, TypeScript e Vite também estão no [frontend público](https://github.com/Henri-7/Front). É apresentado como projeto acadêmico educativo, sem medição biológica ou diagnóstico.

O LinkedIn está configurado como link de contato. E-mail, currículo e domínio ainda precisam ser fornecidos. Preencha `site.url` e substitua o `og:image` de `index.html` por uma URL absoluta ao publicar, para que o compartilhamento social funcione também sem execução de JavaScript. Os metadados específicos dos estudos de caso são atualizados no cliente.

`dist/` contém a entrega estática. O host precisa redirecionar rotas da aplicação para `index.html`; configurações para Vercel e hosts compatíveis com `_redirects` estão incluídas.

Os testes verificam navegação, menu, conteúdo condicional e acessibilidade estrutural com axe. O ambiente DOM não verifica layout nem contraste visual.
