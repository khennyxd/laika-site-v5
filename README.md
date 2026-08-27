# AK4 Labs — Site Institucional
**Versão:** 1.0  
**Stack:** HTML + CSS + JavaScript vanilla  
**Deploy sugerido:** Vercel / Netlify / GitHub Pages

---

## Estrutura do Projeto

```
AK4_Labs/
│
├── index.html          ← Página principal (estrutura/HTML)
│
├── css/
│   └── styles.css      ← Todo o CSS / design / responsividade
│
├── js/
│   └── main.js         ← Scripts (canvas, scroll reveal, menu mobile, blur)
│
├── images/
│   ├── LEIA-ME.md      ← Instruções para adicionar imagens
│   └── (coloca as tuas imagens aqui)
│
├── copy/
│   └── copy.md         ← Todo o texto do site para edição fácil
│
└── README.md           ← Este ficheiro
```

---

## Como Adicionar o Logo

1. Adiciona o ficheiro do logo na pasta `images/` (ex: `logo.png`)
2. Abre o `index.html` e procura os comentários:
   ```html
   <!-- LOGO: Remove o comentário abaixo... -->
   ```
3. Remove o comentário e ajusta o caminho:
   ```html
   <img src="images/logo.png" alt="AK4 Labs" class="nav-logo-img">
   ```
4. Faz o mesmo no footer (procura `<!-- LOGO NO FOOTER -->`)

**Tamanho recomendado do logo:** PNG com fundo transparente, ~300×80px ou proporcional.

---

## Como Editar Textos

Abre `copy/copy.md` — está todo o texto do site organizado por seção, com notas sobre onde cada coisa aparece.

Depois copia para o `index.html` na seção correspondente.

---

## Como Adicionar Imagens ao Site

Ver `images/LEIA-ME.md` para instruções detalhadas.

**Resumo rápido:**
```html
<!-- Coloca a imagem na pasta images/ e usa: -->
<img src="images/nome-do-arquivo.jpg" alt="Descrição">
```

### Imagem OG (para redes sociais — Facebook, WhatsApp)
1. Cria uma imagem `1200×630px` e salva em `images/og-image.jpg`
2. No `index.html`, descomenta esta linha no `<head>`:
   ```html
   <meta property="og:image" content="images/og-image.jpg">
   ```
   > Se o site estiver em produção, usa o URL completo:
   > `content="https://ak4labs.com/images/og-image.jpg"`

---

## Como Mudar o Número de WhatsApp

Procura todas as ocorrências de `wa.me/5511999999999` no `index.html` e substitui pelo número correto.

**Formato correto:** `https://wa.me/[código do país][número sem espaços]`  
Exemplo para Moçambique: `https://wa.me/258840000000`

---

## Como Fazer Deploy na Vercel

1. Cria um repositório no GitHub e faz upload desta pasta
2. Acede a [vercel.com](https://vercel.com) → New Project
3. Importa o repositório
4. Deixa as configurações padrão (a Vercel detecta HTML estático)
5. Clica em Deploy

---

## Paleta de Cores

| Variável CSS      | Hex / Valor                   | Uso                        |
|-------------------|-------------------------------|----------------------------|
| `--blue`          | `#0f293a`                     | Botões primários, fundo    |
| `--blue-mid`      | `#1a3d55`                     | Hover de botões            |
| `--accent`        | `#4a9fd4`                     | Destaques, eyebrows, links |
| `--white`         | `#ffffff`                     | Títulos, texto branco      |
| `--dark`          | `#000000`                     | Fundo do site              |
| `--border`        | `rgba(255,255,255,0.08)`      | Divisórias                 |
| `--glass-bg`      | `rgba(255,255,255,0.04)`      | Cards com efeito glass     |
| `--glass-border`  | `rgba(255,255,255,0.09)`      | Bordas dos cards glass     |
| Texto suave       | `#c8cdd4`                     | Parágrafos, subtítulos     |

Para mudar a cor de destaque do site (accent), edita apenas `--accent` no início de `css/styles.css`.

---

## Tipografia

**Fonte:** [Poppins](https://fonts.google.com/specimen/Poppins) — carregada do Google Fonts

Pesos usados: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)

Para trocar a fonte, edita a linha no `<head>` do `index.html` e a variável `--font` no CSS.

---

## Seções do Site (em ordem)

| Seção            | ID HTML       | Descrição                             |
|------------------|---------------|---------------------------------------|
| Navbar           | —             | Menu de navegação sticky              |
| Hero             | —             | Título principal + CTA                |
| Por que a AK4    | `#sobre`      | Texto de posicionamento + logos ticker|
| Tagline          | `#diferenciais` | Frase de impacto                   |
| Serviços         | `#servicos`   | 6 cards de serviços                   |
| Resultados       | —             | Stats ticker + números + CTA strip    |
| Processo         | `#processo`   | 4 passos com linha animada            |
| Diferenciais     | —             | 4 cards de diferenciais               |
| Testemunhos      | —             | 6 depoimentos de clientes             |
| Final CTA        | —             | Call to action final                  |
| Footer           | —             | Links + copyright + disclaimer        |

---

## Funcionalidades JavaScript

| Função          | Arquivo      | O que faz                                     |
|-----------------|--------------|-----------------------------------------------|
| Ambient Canvas  | `js/main.js` | Orbs animados no fundo (efeito de profundidade)|
| Scroll Reveal   | `js/main.js` | Elementos aparecem ao fazer scroll            |
| Menu Mobile     | `js/main.js` | Hamburguer abre/fecha o menu em mobile        |
| Blur Toggle     | `js/main.js` | Botão de olho revela/oculta a receita gerada  |

---

*AK4 Labs © 2026*
