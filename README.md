# Laika — Site institucional

HTML + CSS + JavaScript vanilla (sem build). Deploy sugerido: Vercel / Netlify / GitHub Pages.

## Estrutura

```
index.html        Página inicial
portfolio.html    Portfólio completo
css/styles.css    Estilos globais + paleta (variáveis em :root)
css/portfolio.css Estilos do portfólio
js/main.js        Canvas de fundo, scroll suave, menu mobile, tradução PT/EN, formulário → WhatsApp
images/           logo-mark.png (logo recortado), logo.png (original), favicon.png, og-image.jpg
```

## Paleta

| Variável          | Valor     | Uso                                   |
|-------------------|-----------|---------------------------------------|
| `--navy`          | `#0f293a` | Fundo base                            |
| `--white`         | `#ffffff` | Títulos e texto                       |
| `--accent`        | `#e08838` | Único detalhe de cor (CTAs, eyebrows) |
| `--navy-deep`     | `#0a1d2a` | Nav, inputs (tom mais fundo do navy)  |
| `--navy-raised`   | `#163a50` | Cartões (tom mais claro do navy)      |
| `--navy-lift`     | `#1f4b66` | Hover de cartões                      |
| `--on-accent`     | `#0f293a` | Texto sobre botões laranja (5.5:1)    |

Os tons `deep/raised/lift` são só variações de luminosidade do mesmo navy. Para mudar a paleta, edite o bloco `:root` no topo de `css/styles.css`.

## Como adicionar um projeto

1. `portfolio.html`: duplique um bloco `<a class="pf-card reveal">` e altere link, categoria, nome, descrição e tags.
2. `index.html` (secção `#projetos`): duplique um `<a class="project-card">`.
3. `js/main.js`: acrescente a entrada correspondente em `proj-cards` (PT e EN) e actualize o "Projetos Publicados" em `cell-values` e no HTML do hero.

## Imagem OG / favicon

`images/og-image.jpg` (1200×630) e `images/favicon.png` já estão incluídos. O URL absoluto da imagem OG em `index.html` assume o domínio `https://laika.co.mz` — ajuste se o domínio for outro.
