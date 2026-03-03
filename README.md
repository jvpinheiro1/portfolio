# Portfolio — João Vitor Pinheiro Garcia

Site pessoal de portfólio. Stack: HTML semântico + Tailwind CSS (CLI) + Vanilla JS.

## Estrutura

```
/
├── index.html          # Página principal
├── src/
│   └── input.css       # Entrada do Tailwind (@tailwind base/components/utilities)
├── dist/
│   └── output.css      # CSS gerado (não commitar — gerado no build)
├── tailwind.config.js  # Config com cores e fontes customizadas
├── package.json
├── vercel.json
└── .gitignore
```

## Rodar localmente

```bash
npm install
npm run dev      # watch mode — regenera o CSS ao salvar o HTML
```

Abra o `index.html` direto no browser (ou use o Live Server do VSCode).

## Deploy no Vercel

1. Suba o projeto para um repositório GitHub
2. Importe o repositório no [vercel.com](https://vercel.com)
3. O Vercel detecta o `vercel.json` e roda automaticamente:
   - `npm install`
   - `npm run build` → gera `dist/output.css` minificado
4. Deploy concluído ✓

Nenhuma configuração extra necessária — o `vercel.json` já define tudo.
