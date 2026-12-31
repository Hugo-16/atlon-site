# Site ATLON

Site institucional da ATLON (automação, IA, GEO e sites), feito a partir do Brand Book.

**Stack:** React 19 + Vite · GSAP (ScrollTrigger, SplitText, @gsap/react) · DotGrid (React Bits)

## Rodar

```bash
npm install
npm run dev            # desenvolvimento
npm run build          # site de produção em dist/
npm run build:single   # um único index.html autocontido em dist-single/
```

## Estrutura

- `src/styles/tokens.css` — cores (paleta Amarelo e preto), tipografia e movimento centralizados
- `src/content.js` — todos os textos, serviços, fluxo e etapas
- `src/components/DotGrid.jsx` — fundo animado (React Bits), paleta Amarelo e preto
- `src/components/Logo.jsx` — símbolo Monólito A em SVG (geometria medida da referência)
- `src/App.jsx` — seções e animações GSAP
- `src/components/reactbits/` — componentes React Bits do registro `@react-bits` (ver `components.json`):
  - `StaggeredMenu` — menu mobile (adaptado: PT-BR, fecha no clique/Esc, painel inerte fechado, reduced-motion)
  - `DecryptedText` — links do menu e do rodapé "decodificam" no hover; rótulos de seção ao entrar na tela
  - `Magnet` — CTAs "Transforme seu negócio" (nav e hero)
  - `SpotlightCard` — luz amarela que segue o cursor nos cards de serviço
  - `ClickSpark` — faíscas amarelas no botão Enviar
  - `AnimatedContent` — entrada do rodapé e da confirmação do formulário

Para adicionar mais: `npx shadcn@latest add @react-bits/<Nome>-JS-CSS` (ou o MCP do shadcn).

## Acessibilidade

Navegação por teclado, link "pular para o conteúdo", foco visível, e todas as animações
(GSAP, DotGrid e React Bits) desligam ou ficam instantâneas com `prefers-reduced-motion`.

## Pendências (a validar com a ATLON)

- Lettering ATLON provisório em Space Grotesk (não aprovado)
- Nomes das divisões (ATLON Automation / Intelligence / GEO / Web) ainda sugestões
- Formulário de contato não envia: conectar a e-mail, CRM ou webhook (ex.: n8n)
- E-mail, WhatsApp, domínio e redes sociais não definidos
