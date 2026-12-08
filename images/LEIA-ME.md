# Pasta de Imagens — Laika Labs

Coloca aqui todas as imagens do site.

## Como usar uma imagem no site

1. Adiciona o ficheiro de imagem nesta pasta (ex: `hero-foto.jpg`)
2. No `index.html`, usa o caminho relativo:

```html
<img src="images/hero-foto.jpg" alt="Descrição da imagem">
```

## Onde colocar imagens no site

### Logo (navbar e footer)
```html
<!-- Substitui o placeholder na navbar -->
<img src="images/logo.png" alt="Laika Labs" class="nav-logo-img">

<!-- Substitui no footer -->
<img src="images/logo.png" alt="Laika Labs" class="footer-logo-img">
```

### Hero (lado direito — grelha de 4 células)
```html
<!-- Substitui uma ou mais células do hero por uma imagem real -->
<div class="hero-img-cell">
  <img src="images/hero-dashboard.jpg" alt="Dashboard" style="width:100%;height:100%;object-fit:cover;">
</div>
```

### Testemunhos (avatar dos clientes)
```html
<!-- Substitui o avatar com iniciais por uma foto real -->
<div class="testimonial-avatar">
  <img src="images/cliente-carlos.jpg" alt="Carlos M." style="width:100%;height:100%;border-radius:50%;object-fit:cover;">
</div>
```

## Formatos recomendados

| Uso           | Formato | Tamanho recomendado   |
|---------------|---------|-----------------------|
| Logo          | PNG     | ~300×80px (fundo transparente) |
| Hero cells    | JPG/WebP| 600×400px ou maior    |
| Avatares      | JPG/PNG | 100×100px (quadrado)  |
| OG Image (social) | JPG | 1200×630px           |

## Boas práticas

- Usa nomes em minúsculas sem espaços: `minha-imagem.jpg` ✅, `Minha Imagem.jpg` ❌
- Comprime as imagens antes de adicionar (usa [squoosh.app](https://squoosh.app))
- Prefere WebP para melhor performance
