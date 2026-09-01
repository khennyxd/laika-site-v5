/* ============================================================
   LAIKA — Scripts (baseado em AK4 Labs v4.3)
   ============================================================ */

/* ─── AMBIENT CANVAS ─── */
(function () {
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas.getContext("2d");
  let W, H, t = 0;
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize(); window.addEventListener("resize", resize);
  const orbs = [
    { x: 0.15, y: 0.3,  r: 0.55, speed: 0.00007, color: "#171410" },
    { x: 0.85, y: 0.65, r: 0.5,  speed: 0.00005, color: "#221D17" },
    { x: 0.5,  y: 0.5,  r: 0.4,  speed: 0.00004, color: "#100D0A" },
  ];
  function draw() {
    ctx.clearRect(0, 0, W, H);
    orbs.forEach((orb, i) => {
      const x = (orb.x + Math.sin(t * orb.speed * 1000 + i) * 0.1) * W;
      const y = (orb.y + Math.cos(t * orb.speed * 1000 + i * 2) * 0.08) * H;
      const r = orb.r * Math.min(W, H);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, orb.color + "65"); g.addColorStop(1, "transparent");
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
    });
    t++; requestAnimationFrame(draw);
  }
  draw();
})();

/* ─── SMOOTH SCROLLER (estilo consulting.com) ─── */
(function () {
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  document.body.classList.add('has-smooth-scroll');
  document.documentElement.style.overflow = 'hidden';
  document.documentElement.style.height = '100%';
  document.body.style.overflow = 'hidden';
  document.body.style.height = '100%';

  // Wrap para transladar
  const wrap = document.createElement('div');
  wrap.id = 'scroll-wrap';
  wrap.style.cssText = 'position:fixed;top:0;left:0;width:100%;will-change:transform;';

  // Move conteúdo (excluindo nav que ficará fixed pelo CSS)
  while (document.body.firstChild) wrap.appendChild(document.body.firstChild);
  document.body.appendChild(wrap);

  // Nav precisa de sair do wrap para funcionar como fixed
  const nav = wrap.querySelector('nav');
  if (nav) {
    document.body.insertBefore(nav, wrap);
    // Espaçador para compensar o nav fixed
    wrap.style.paddingTop = '72px';
  }

  // Dropdown do menu também sai do wrap
  const navLinks = document.getElementById('nav-links');
  if (navLinks && navLinks.parentNode === wrap) {
    document.body.insertBefore(navLinks, wrap);
  }

  let current = 0;
  let target  = 0;
  const LERP  = 0.1;

  function limit() { return wrap.scrollHeight - window.innerHeight; }

  window.addEventListener('wheel', function(e) {
    target += e.deltaY;
    target = Math.max(0, Math.min(target, limit()));
  }, { passive: true });

  window.addEventListener('resize', function() {
    target = Math.min(target, limit());
    current = Math.min(current, limit());
  });

  // Anchor links
  document.addEventListener('click', function(e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const dest = document.querySelector(a.getAttribute('href'));
    if (!dest) return;
    e.preventDefault();
    const wrapRect = wrap.getBoundingClientRect();
    const destRect = dest.getBoundingClientRect();
    target = Math.max(0, Math.min(
      current + destRect.top - wrapRect.top - 72,
      limit()
    ));
  });

  // Reveal elements baseado em posição real
  function checkReveal() {
    const wrapTop = wrap.getBoundingClientRect().top;
    document.querySelectorAll('.reveal:not(.in)').forEach(function(el) {
      const elTop = el.getBoundingClientRect().top - wrapTop + current;
      if (elTop < current + window.innerHeight * 0.9) {
        el.classList.add('in');
      }
    });
  }

  // RAF loop único
  (function loop() {
    current += (target - current) * LERP;
    if (Math.abs(target - current) < 0.05) current = target;
    wrap.style.transform = 'translateY(' + (-current).toFixed(3) + 'px)';
    checkReveal();
    requestAnimationFrame(loop);
  })();
})();

/* ─── SCROLL REVEAL ─── */
(function () {
  const io = new IntersectionObserver(
    (entries) => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();

/* ─── MENU MOBILE ─── */
function toggleMenu(btn) {
  const links = document.getElementById("nav-links");
  const open = links.classList.toggle("open");
  if (open) {
    links.querySelectorAll("a").forEach(a => { a.onclick = () => links.classList.remove("open"); });
  }
}

/* ─── BLUR TOGGLE ─── */
function toggleReveal() {
  const val = document.getElementById("revenue-val");
  const icon = document.getElementById("eye-icon");
  const revealed = val.classList.toggle("revealed");
  icon.innerHTML = revealed
    ? '<path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>'
    : '<path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/>';
}

/* ─── TRANSLATIONS ─── */
const LANG_KEY = "laika-lang";

const T = {
  pt: {
    nav: ["Serviços","Processo","Diferenciais","Sobre","Falar no WhatsApp"],
    "hero-eyebrow": "Consultoria técnica",
    "hero-h1": 'Os sistemas que levam o seu negócio <em class="em-blue">mais longe.</em>',
    "hero-sub": "A Laika desenha e constrói os sistemas, websites e ferramentas que a sua empresa precisa para operar com mais eficiência — sem complicação técnica desnecessária.",
    "hero-btn-wa": "Falar no WhatsApp",
    "hero-btn-ghost": "Ver serviços →",
    "hero-meta": "Fundada em 2026 &nbsp;|&nbsp; Sediada em Maputo",
    "cell-labels": ["Tempo Médio de Entrega","Stack","Suporte Pós-Entrega","Dependência de Terceiros"],
    "cell-status": "Ao vivo",
    "cell-trend": "",
    "ticker": ["Rigor","Técnico","Zero","Dependência de Terceiros","100%","Suporte Incluído","Direta","Comunicação","Duráveis","Sistemas","Completa","Documentação"],
    "why-eyebrow": "Por que a Laika",
    "why-h2": "Construímos o que a maioria das agências promete e nunca entrega.",
    "why-p1": "O nome vem da Laika, a primeira criatura a orbitar a Terra — a primeira a ir onde ninguém tinha ido. É essa a lógica com que trabalhamos: quando não existe uma solução pronta para o seu processo, construímos uma.",
    "why-p2": "Não somos uma agência de marketing genérico. Somos uma consultoria técnica — desenhamos e construímos os websites, sistemas internos e software que uma empresa precisa para operar com menos fricção e mais controlo sobre o seu próprio negócio.",
    "tag-eyebrow": "Para quem já não aceita menos que rigor técnico",
    "tag-h2": 'A consultoria técnica para negócios que querem <em class="em-blue">ir mais longe.</em>',
    "tag-p": "A Laika existe para empresas que precisam de infraestrutura digital de verdade — não de mais uma campanha, mais um post, mais ruído. Sistemas que funcionam sozinhos e duram.",
    "serv-eyebrow": "Serviços",
    "serv-h2": "Uma arquitetura técnica completa.",
    "serv-p": "Cada serviço é desenhado para funcionar de forma integrada — da presença institucional à automação interna. Não vendemos peças soltas. Instalamos sistemas.",
    "serv-cards": [
      ["01 — Presença","Website Institucional","Sites desenhados para transmitir credibilidade e converter visitantes em contacto real. Arquitetura técnica sólida, carregamento rápido, sem enfeite desnecessário.","Saiba mais →"],
      ["02 — Conversão","Landing Pages","Páginas criadas com foco total numa única ação — lançamento de produto, captação de leads ou apresentação de proposta técnica.","Saiba mais →"],
      ["03 — Operação","Sistemas Internos","Portais de cliente, gestão de propostas, dashboards operacionais — ferramentas feitas à medida do processo real da sua empresa.","Saiba mais →"],
      ["04 — Eficiência","Automação & Integrações","O que hoje é feito manualmente ou em Excel, automatizado e ligado aos outros sistemas que a sua empresa já usa.","Saiba mais →"],
      ["05 — Estratégia","Consultoria de Arquitetura Técnica","Diagnóstico e planeamento antes de construir. Para empresas que precisam de decidir a estrutura certa antes de investir em desenvolvimento.","Saiba mais →"],
    ],
    "cases-eyebrow": "Cases",
    "cases-h2": "Projetos que geraram resultado real.",
    "cases-p": "Alguns dos trabalhos que transformaram operações de negócio em máquinas de crescimento.",
    "cases-cards": [
      ["Grupo Alora","Loja de moda com tráfego alto mas conversão abaixo de 2% — funil e páginas sem coerência estratégica.","+127% conversão","MT 2.4M gerado","4.8x ROAS","Tráfego Pago + Landing Pages + Funil de Vendas"],
      ["TechPay","Plataforma B2B com ciclo de venda longo, sem automação de nutrição e alto custo de aquisição.","-48% CAC","3.1x mais demos","ROI em 38 dias","Funil de Vendas + Tráfego Pago + Website"],
      ["Clínica Vértice","Clínica de estética com agenda ociosa e dependência total de indicações para aquisição de novos pacientes.","+210 agendamentos/mês","5.2x ROAS","Agenda cheia em 21 dias","Tráfego Pago + Landing Pages + Branding"],
    ],
    "res-eyebrow": "Compromissos",
    "res-h2": "Sem números inflados. Só o que entregamos de facto.",
    "res-p": "A Laika é nova como marca de consultoria técnica — por isso preferimos compromissos claros a estatísticas por inflar.",
    "res-cells": [
      ["Tempo Médio de Entrega","Do diagnóstico à entrega, com comunicação constante."],
      ["Stack Próprio","Sem plataformas fechadas nem licenças de terceiros."],
      ["Suporte Pós-Entrega","Um sistema entregue e abandonado não serve a ninguém."],
    ],
    "cta-eyebrow": "Próximo passo",
    "cta-h2": "Pronto para simplificar<br><em>a sua operação?</em>",
    "cta-btn": "Falar no WhatsApp",
    "proc-eyebrow": "Processo",
    "proc-h2": "Como construímos o seu sistema.",
    "proc-p": "Um processo estruturado e previsível. Sem burocracia, sem enrolação — clareza desde a primeira conversa.",
    "proc-steps": [
      ["Diagnóstico Técnico","Analisamos o seu processo real — onde está a fricção, o que é manual, o que já existe e pode ser reaproveitado."],
      ["Arquitetura do Sistema","Desenhamos a estrutura completa — website, sistema ou automação — antes de escrever uma linha de código."],
      ["Construção","Implementamos com rigor e comunicação constante. Entregamos em semanas, não em meses."],
      ["Suporte Contínuo","Um sistema entregue e abandonado não serve a ninguém. Ficamos disponíveis depois do lançamento."],
    ],
    "dif-eyebrow": "Diferenciais",
    "dif-h2": "O que nos diferencia.",
    "dif-p": "Enquanto muitas agências vendem promessas, a Laika constrói sistemas que continuam a funcionar depois de nós sairmos.",
    "dif-cards": [
      ["Rigor Técnico","Não decoramos problemas — resolvemo-los. Cada sistema é desenhado com a mesma precisão que esperaria de um engenheiro, não de um criativo."],
      ["Sistemas que Duram","Construímos para durar anos, não para o lançamento. Código limpo, documentado e fácil de manter — inclusive por outra equipa, se for preciso."],
      ["Sem Dependência de Terceiros","Nada de plataformas fechadas nem licenças que prendem o seu negócio a nós. O sistema é seu, o código é seu."],
      ["Comunicação Direta","Sem intermediários, sem relatórios genéricos. Fala diretamente com quem está a construir o seu sistema."],
    ],
    "cli-eyebrow": "Clientes",
    "cli-h2": "O que nossos clientes dizem.",
    "cli-p": "Resultados reais de empresas que apostaram na estrutura certa para crescer.",
    "tkeys": {
      t0q: '«Antes da AK4 Labs, nossa taxa de conversão estava em 2,1%. <strong>Depois de 60 dias com o sistema deles, chegamos a 7,4% — mantendo o mesmo volume de tráfego.</strong>»',
      t0n: "Américo Nhantumbo", t0r: "Fundador · Grupo Alora",
      t1q: '«A equipe da AK4 não só entregou o site — <strong>construíram um funil completo que hoje representa 40% da nossa receita mensal.</strong> Parece outro nível.»',
      t1n: "Fátima Sitoe", t1r: "CEO · Clínica Vértice",
      t2q: '«Tentei três agências antes. Nenhuma entregou o que prometeu. <strong>Com a AK4, em 45 dias tínhamos ROI positivo e um sistema funcionando de verdade.</strong>»',
      t2n: "Celestino Macamo", t2r: "Director · TechPay",
      t3q: '«O que mais me impressionou foi a velocidade. <strong>Em três semanas já tínhamos o sistema rodando e os primeiros resultados chegaram antes do esperado.</strong>»',
      t3n: "Lurdes Cossa", t3r: "Fundadora · Academia Prisma",
      t4q: '«Triplicamos o volume de leads qualificados sem aumentar o investimento. <strong>A diferença foi a estrutura — e a AK4 Labs sabe fazer isso melhor que ninguém.</strong>»',
      t4n: "Horácio Bila", t4r: "Sócio · Rede Lumina",
      t5q: '«Não esperava tanto em tão pouco tempo. <strong>O sistema de automação que implementaram economiza pelo menos 20 horas da equipe por semana — e vende mais.</strong>»',
      t5n: "Conceição Muianga", t5r: "CMO · Constru X",
    },
    "fcta-eyebrow": "Vamos construir",
    "fcta-h2": "Um sistema que <em>funciona por si.</em>",
    "fcta-p": "Não trabalhamos com todos. Mas se o seu negócio precisa de infraestrutura técnica de verdade, vale a pena conversar.",
    "fcta-btn": "Falar no WhatsApp",
    "footer-tagline": "Laika é a consultoria técnica para empresas que precisam de websites, sistemas e software que realmente funcionam — sem complicação desnecessária.",
    "footer-links": ["Serviços","Processo","Portfólio","Sobre","Contacto"],
  },

  en: {
    nav: ["Services","Process","Differentials","About","Chat on WhatsApp"],
    "hero-eyebrow": "Technical consultancy",
    "hero-h1": 'The systems that take your business <em class="em-blue">further.</em>',
    "hero-sub": "Laika designs and builds the systems, websites and tools your company needs to operate more efficiently — without unnecessary technical complication.",
    "hero-btn-wa": "Chat on WhatsApp",
    "hero-btn-ghost": "See services →",
    "hero-meta": "Founded in 2026 &nbsp;|&nbsp; Based in Maputo",
    "cell-labels": ["Average Delivery Time","Stack","Post-Launch Support","Third-Party Dependency"],
    "cell-status": "Live",
    "cell-trend": "",
    "ticker": ["Rigor","Technical","Zero","Third-Party Dependency","100%","Support Included","Direct","Communication","Durable","Systems","Full","Documentation"],
    "why-eyebrow": "Why Laika",
    "why-h2": "We build what most agencies promise and never deliver.",
    "why-p1": "The name comes from Laika, the first living creature to orbit Earth — the first to go where no one had gone before. That's the logic we work by: when there's no ready-made solution for your process, we build one.",
    "why-p2": "We're not a generic marketing agency. We're a technical consultancy — we design and build the websites, internal systems and software a company needs to operate with less friction and more control over its own business.",
    "tag-eyebrow": "For those who no longer settle for less than technical rigor",
    "tag-h2": 'The technical consultancy for businesses that want to <em class="em-blue">go further.</em>',
    "tag-p": "Laika exists for companies that need real digital infrastructure — not another campaign, another post, more noise. Systems that run on their own and last.",
    "serv-eyebrow": "Services",
    "serv-h2": "A complete technical architecture.",
    "serv-p": "Each service is designed to work in an integrated way — from institutional presence to internal automation. We don't sell loose pieces. We install systems.",
    "serv-cards": [
      ["01 — Presence","Institutional Website","Sites designed to convey credibility and convert visitors into real contact. Solid technical architecture, fast loading, no unnecessary decoration.","Learn more →"],
      ["02 — Conversion","Landing Pages","Pages built with total focus on a single action — product launch, lead capture, or a technical proposal presentation.","Learn more →"],
      ["03 — Operations","Internal Systems","Client portals, proposal management, operational dashboards — tools built around your company's real process.","Learn more →"],
      ["04 — Efficiency","Automation & Integrations","What's done manually or in Excel today, automated and connected to the other systems your company already uses.","Learn more →"],
      ["05 — Strategy","Technical Architecture Consulting","Diagnosis and planning before building. For companies that need to decide the right structure before investing in development.","Learn more →"],
    ],
    "cases-eyebrow": "Cases",
    "cases-h2": "Projects that generated real results.",
    "cases-p": "Some of the work that turned business operations into growth machines.",
    "cases-cards": [
      ["Grupo Alora","Fashion store with high traffic but conversion below 2% — funnel and pages lacking strategic coherence.","+127% conversion","MT 2.4M generated","4.8x ROAS","Paid Traffic + Landing Pages + Sales Funnel"],
      ["TechPay","B2B platform with a long sales cycle, no nurture automation and high acquisition cost.","-48% CAC","3.1x more demos","ROI in 38 days","Sales Funnel + Paid Traffic + Website"],
      ["Clínica Vértice","Aesthetic clinic with idle schedule and total dependency on referrals for new patient acquisition.","+210 bookings/month","5.2x ROAS","Full schedule in 21 days","Paid Traffic + Landing Pages + Branding"],
    ],
    "res-eyebrow": "Commitments",
    "res-h2": "No inflated numbers. Just what we actually deliver.",
    "res-p": "Laika is new as a technical consultancy brand — so we prefer clear commitments over inflated statistics.",
    "res-cells": [
      ["Average Delivery Time","From diagnosis to delivery, with constant communication."],
      ["Own Stack","No locked platforms or third-party licenses."],
      ["Post-Launch Support","A system delivered and abandoned serves no one."],
    ],
    "cta-eyebrow": "Next step",
    "cta-h2": "Ready to simplify<br><em>your operation?</em>",
    "cta-btn": "Chat on WhatsApp",
    "proc-eyebrow": "Process",
    "proc-h2": "How we build your system.",
    "proc-p": "A structured, predictable process. No bureaucracy, no stalling — clarity from the first conversation.",
    "proc-steps": [
      ["Technical Diagnosis","We analyze your real process — where the friction is, what's manual, what already exists and can be reused."],
      ["System Architecture","We design the full structure — website, system or automation — before writing a single line of code."],
      ["Build","We implement with rigor and constant communication. We deliver in weeks, not months."],
      ["Ongoing Support","A system delivered and abandoned serves no one. We stay available after launch."],
    ],
    "dif-eyebrow": "Differentials",
    "dif-h2": "What sets us apart.",
    "dif-p": "While many agencies sell promises, Laika builds systems that keep working after we leave.",
    "dif-cards": [
      ["Technical Rigor","We don't decorate problems — we solve them. Every system is designed with the precision you'd expect from an engineer, not a creative."],
      ["Systems That Last","We build for years, not for launch day. Clean, documented code that's easy to maintain — including by another team, if needed."],
      ["No Third-Party Dependency","No locked platforms, no licenses that tie your business to us. The system is yours, the code is yours."],
      ["Direct Communication","No middlemen, no generic reports. You talk directly to whoever is building your system."],
    ],
    "cli-eyebrow": "Clients",
    "cli-h2": "What our clients say.",
    "cli-p": "Real results from companies that bet on the right structure to grow.",
    "tkeys": {
      t0q: '«Before AK4 Labs, our conversion rate was 2.1%. <strong>After 60 days with their system, we reached 7.4% — keeping the same traffic volume.</strong>»',
      t0n: "Américo Nhantumbo", t0r: "Founder · Grupo Alora",
      t1q: '«The AK4 team didn\'t just deliver the site — <strong>they built a complete funnel that today accounts for 40% of our monthly revenue.</strong> It feels like another level.»',
      t1n: "Fátima Sitoe", t1r: "CEO · Clínica Vértice",
      t2q: '«I tried three agencies before. None delivered what they promised. <strong>With AK4, in 45 days we had positive ROI and a system that actually worked.</strong>»',
      t2n: "Celestino Macamo", t2r: "Director · TechPay",
      t3q: '«What impressed me most was the speed. <strong>In three weeks we already had the system running and the first results came earlier than expected.</strong>»',
      t3n: "Lurdes Cossa", t3r: "Founder · Academia Prisma",
      t4q: '«We tripled our volume of qualified leads without increasing spend. <strong>The difference was the structure — and AK4 Labs knows how to do that better than anyone.</strong>»',
      t4n: "Horácio Bila", t4r: "Partner · Rede Lumina",
      t5q: '«I didn\'t expect this much in such a short time. <strong>The automation system they implemented saves at least 20 team-hours a week — and sells more.</strong>»',
      t5n: "Conceição Muianga", t5r: "CMO · Constru X",
    },
    "fcta-eyebrow": "Let's build",
    "fcta-h2": "A system that <em>works on its own.</em>",
    "fcta-p": "We don't work with everyone. But if your business needs real technical infrastructure, it's worth talking.",
    "fcta-btn": "Chat on WhatsApp",
    "footer-tagline": "Laika is the technical consultancy for companies that need websites, systems and software that actually work — without unnecessary complication.",
    "footer-links": ["Services","Process","Portfolio","About","Contact"],
  }
};

function applyLang(lang) {
  const t = T[lang]; if (!t) return;
  localStorage.setItem(LANG_KEY, lang);
  document.getElementById("lang-pt").classList.toggle("active", lang === "pt");
  document.getElementById("lang-en").classList.toggle("active", lang === "en");

  /* helper */
  function txt(sel, val) { document.querySelectorAll(sel).forEach(el => el.textContent = val); }
  function htm(sel, val) { document.querySelectorAll(sel).forEach(el => el.innerHTML = val); }

  /* NAV — inline links */
  const navAs = document.querySelectorAll('#nav-links-inline a, #nav-links a');
  /* deduplicate by href */
  const seen = {}; navAs.forEach(a => {
    const href = a.getAttribute('href');
    if (seen[href]) return; seen[href] = true;
    const idx = ["#servicos","#processo","#diferenciais","#sobre","https://wa.me/5511999999999"].indexOf(href);
    if (idx >= 0 && t.nav[idx]) a.textContent = t.nav[idx];
  });

  /* HERO */
  const hEy = document.querySelector('.hero-eyebrow'); if (hEy) hEy.textContent = t["hero-eyebrow"];
  const hH1 = document.querySelector('.hero h1'); if (hH1) hH1.innerHTML = t["hero-h1"];
  const hSub = document.querySelector('.hero-sub'); if (hSub) hSub.innerHTML = t["hero-sub"];
  const hGhost = document.querySelector('.btn-ghost'); if (hGhost) hGhost.textContent = t["hero-btn-ghost"];
  const hMeta = document.querySelector('.hero-meta'); if (hMeta) hMeta.innerHTML = t["hero-meta"];

  /* All WA buttons */
  document.querySelectorAll('a[href*="wa.me"]').forEach(btn => {
    const svg = btn.querySelector('svg');
    btn.innerHTML = '';
    if (svg) btn.appendChild(svg);
    btn.appendChild(document.createTextNode(' ' + t["hero-btn-wa"]));
  });

  /* CELLS */
  document.querySelectorAll('.hero-img-cell').forEach((cell, i) => {
    const lbl = cell.querySelector('.cell-label');
    if (lbl && t["cell-labels"][i]) lbl.textContent = t["cell-labels"][i];
  });
  const statusEl = document.querySelector('.cell-status');
  if (statusEl) { const pulse = statusEl.querySelector('.cell-pulse'); statusEl.innerHTML = ''; if (pulse) statusEl.appendChild(pulse); statusEl.appendChild(document.createTextNode(' ' + t["cell-status"])); }
  const trendEl = document.querySelector('.cell-trend');
  if (trendEl) { const svg = trendEl.querySelector('svg'); trendEl.innerHTML = ''; if (svg) trendEl.appendChild(svg); trendEl.appendChild(document.createTextNode(' ' + t["cell-trend"])); }

  /* TICKER */
  const tkNums = document.querySelectorAll('.ticker-num');
  const tkLbls = document.querySelectorAll('.ticker-label');
  const tk = t.ticker;
  tkNums.forEach((n, i) => { const idx = (i * 2) % tk.length; n.textContent = tk[idx] || n.textContent; });
  tkLbls.forEach((l, i) => { const idx = (i * 2 + 1) % tk.length; l.textContent = tk[idx] || l.textContent; });

  /* WHY */
  const wSec = document.getElementById('sobre');
  if (wSec) {
    const ey = wSec.querySelector('.eyebrow'); if (ey) ey.textContent = t["why-eyebrow"];
    const h2 = wSec.querySelector('h2'); if (h2) h2.textContent = t["why-h2"];
    const ps = wSec.querySelectorAll('.why-left > div > p');
    if (ps[0]) ps[0].textContent = t["why-p1"];
    if (ps[1]) ps[1].textContent = t["why-p2"];
  }

  /* TAGLINE */
  const tSec = document.getElementById('diferenciais');
  if (tSec) {
    const ey = tSec.querySelector('.eyebrow'); if (ey) ey.textContent = t["tag-eyebrow"];
    const h2 = tSec.querySelector('h2'); if (h2) h2.innerHTML = t["tag-h2"];
    const p = tSec.querySelector('p'); if (p) p.textContent = t["tag-p"];
  }

  /* SERVIÇOS — ONLY h3, p, arrow. Eyebrow (category) preserved as-is from array[0] */
  const sSec = document.getElementById('servicos');
  if (sSec) {
    const sh = sSec.querySelector('.section-header');
    if (sh) {
      const ey = sh.querySelector('.eyebrow'); if (ey) ey.textContent = t["serv-eyebrow"];
      const h2 = sh.querySelector('h2'); if (h2) h2.textContent = t["serv-h2"];
      const p = sh.querySelector('p'); if (p) p.textContent = t["serv-p"];
    }
    sSec.querySelectorAll('.service-card').forEach((card, i) => {
      const d = t["serv-cards"][i]; if (!d) return;
      const ey = card.querySelector('.service-card-eyebrow'); if (ey) ey.textContent = d[0];
      const h3 = card.querySelector('h3'); if (h3) h3.textContent = d[1];
      const p = card.querySelector('p:not(.service-card-eyebrow)'); if (p) p.textContent = d[2];
      const arr = card.querySelector('.service-card-arrow'); if (arr) arr.textContent = d[3];
    });
  }

  /* CASES */
  const cSec = document.getElementById('cases');
  if (cSec) {
    const sh = cSec.querySelector('.section-header');
    if (sh) {
      const ey = sh.querySelector('.eyebrow'); if (ey) ey.textContent = t["cases-eyebrow"];
      const h2 = sh.querySelector('h2'); if (h2) h2.textContent = t["cases-h2"];
      const p = sh.querySelector('p'); if (p) p.textContent = t["cases-p"];
    }
    cSec.querySelectorAll('.case-card').forEach((card, i) => {
      const d = t["cases-cards"][i]; if (!d) return;
      const h3 = card.querySelector('h3'); if (h3) h3.textContent = d[0];
      const ps = card.querySelectorAll('p'); if (ps[0]) ps[0].textContent = d[1];
      card.querySelectorAll('.case-metric').forEach((m, mi) => {
        const svg = m.querySelector('svg'); m.innerHTML = ''; if (svg) m.appendChild(svg);
        m.appendChild(document.createTextNode(d[2 + mi] || ''));
      });
      const serv = card.querySelector('.case-services'); if (serv) serv.textContent = d[5];
    });
  }

  /* RESULTADOS */
  document.querySelectorAll('.number-cell').forEach((cell, i) => {
    const d = t["res-cells"][i]; if (!d) return;
    const lbl = cell.querySelector('.number-cell-label'); if (lbl) lbl.textContent = d[0];
    const sub = cell.querySelector('.number-cell-sub'); if (sub) sub.textContent = d[1];
  });
  document.querySelectorAll('.section-header').forEach(sh => {
    if (sh.parentElement && sh.parentElement.querySelector('.numbers-grid')) {
      const ey = sh.querySelector('.eyebrow'); if (ey) ey.textContent = t["res-eyebrow"];
      const h2 = sh.querySelector('h2'); if (h2) h2.textContent = t["res-h2"];
      const p = sh.querySelector('p'); if (p) p.textContent = t["res-p"];
    }
  });
  const ctaC = document.querySelector('.stats-cta-content');
  if (ctaC) {
    const ey = ctaC.querySelector('.stats-cta-eyebrow'); if (ey) ey.textContent = t["cta-eyebrow"];
    const h2 = ctaC.querySelector('h2'); if (h2) h2.innerHTML = t["cta-h2"];
  }

  /* PROCESSO — ONLY h3, p. Eyebrow (step num) never touched */
  const pSec = document.getElementById('processo');
  if (pSec) {
    const sh = pSec.querySelector('.section-header');
    if (sh) {
      const ey = sh.querySelector('.eyebrow'); if (ey) ey.textContent = t["proc-eyebrow"];
      const h2 = sh.querySelector('h2'); if (h2) h2.textContent = t["proc-h2"];
      const p = sh.querySelector('p'); if (p) p.textContent = t["proc-p"];
    }
    pSec.querySelectorAll('.process-step').forEach((step, i) => {
      const d = t["proc-steps"][i]; if (!d) return;
      const h3 = step.querySelector('h3'); if (h3) h3.textContent = d[0];
      const p = step.querySelector('p:not(.process-step-num)'); if (p) p.textContent = d[1];
      /* process-step-num ("01","02"...) nunca é tocado */
    });
  }

  /* DIFERENCIAIS cards */
  document.querySelectorAll('.diff-card').forEach((card, i) => {
    const d = t["dif-cards"][i]; if (!d) return;
    const h3 = card.querySelector('h3'); if (h3) h3.textContent = d[0];
    const p = card.querySelector('p'); if (p) p.textContent = d[1];
  });
  document.querySelectorAll('.section-header').forEach(sh => {
    if (sh.parentElement && sh.parentElement.querySelector('.diff-grid')) {
      const ey = sh.querySelector('.eyebrow'); if (ey) ey.textContent = t["dif-eyebrow"];
      const h2 = sh.querySelector('h2'); if (h2) h2.textContent = t["dif-h2"];
      const p = sh.querySelector('p'); if (p) p.textContent = t["dif-p"];
    }
  });

  /* CLIENTES header */
  const cliEy = document.getElementById('cli-eyebrow-el'); if (cliEy) cliEy.textContent = t["cli-eyebrow"];
  const cliH2 = document.getElementById('cli-h2-el'); if (cliH2) cliH2.textContent = t["cli-h2"];
  const cliP = document.getElementById('cli-p-el'); if (cliP) cliP.textContent = t["cli-p"];

  /* TESTEMUNHOS — via data-tkey */
  document.querySelectorAll('[data-tkey]').forEach(el => {
    const key = el.getAttribute('data-tkey');
    const val = t.tkeys[key]; if (!val) return;
    if (key.endsWith('q')) el.innerHTML = val;
    else el.textContent = val;
  });

  /* FINAL CTA */
  const fcta = document.querySelector('.final-cta-glass');
  if (fcta) {
    const ey = fcta.querySelector('.final-cta-eyebrow'); if (ey) ey.textContent = t["fcta-eyebrow"];
    const h2 = fcta.querySelector('h2'); if (h2) h2.innerHTML = t["fcta-h2"];
    const p = fcta.querySelector('p'); if (p) p.textContent = t["fcta-p"];
  }

  /* FOOTER */
  const ftag = document.querySelector('.footer-tagline'); if (ftag) ftag.textContent = t["footer-tagline"];
  document.querySelectorAll('.footer-links a').forEach((a, i) => {
    if (t["footer-links"][i]) a.textContent = t["footer-links"][i];
  });
}

function setLang(lang) { applyLang(lang); }

(function () {
  const saved = localStorage.getItem(LANG_KEY) || "pt";
  applyLang(saved);
})();

/* ─── FORMULARIO DE CONTACTO ─── */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const WA_NUMBER = "258876508691";

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      name: form.name.value.trim(),
      business: form.business.value.trim(),
      email: form.email.value.trim(),
      whatsapp: form.whatsapp.value.trim(),
      service: form.service.value,
      budget: form.budget.value.trim(),
      message: form.message.value.trim(),
    };

    // validacao simples com destaque visual dos campos em falta
    let firstInvalid = null;
    form.querySelectorAll(".form-field").forEach((field) => field.classList.remove("form-error"));
    Array.from(form.elements).forEach((el) => {
      if (el.required && !el.value.trim()) {
        const field = el.closest(".form-field");
        if (field) field.classList.add("form-error");
        if (!firstInvalid) firstInvalid = el;
      }
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    const lines = [
      "Novo pedido de proposta — via site Laika",
      "",
      "Nome: " + data.name,
      "Negócio: " + data.business,
      "Email: " + data.email,
      "WhatsApp: " + data.whatsapp,
      "Tipo de projeto: " + data.service,
    ];
    if (data.budget) lines.push("Orçamento previsto: " + data.budget);
    lines.push("", "Proposta / Descrição:", data.message);

    const text = encodeURIComponent(lines.join("\n"));
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + text, "_blank");
  });
})();
