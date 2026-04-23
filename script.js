/**
 * VERITAS WEB v3 — script.js
 * Melhorias: data-project, Instagram, portfolio filter, remoção de JS inline,
 * validação aprimorada, nav active, safe DOM checks, loading state.
 */

(function () {
  'use strict';

  /* ==============================================
     DADOS DOS PROJETOS
     ============================================== */
  const projects = [
    {
      id: '0',
      title: 'Ferreira & Associados',
      category: 'Site Institucional',
      desc: 'Site completo para escritório de advogados. Visual sofisticado e profissional, com apresentação institucional sólida, áreas de atuação bem definidas, equipe jurídica destacada, depoimentos de clientes, formulário de contato/orçamento e elementos que transmitam credibilidade, confiança e autoridade jurídica.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      bg: 'linear-gradient(135deg, #4a5f67 0%, #7f9473 100%)',
      url: 'https://pyjovemcatolico.github.io/Advocacia-Ferreira/',
    },
    {
      id: '1',
      title: 'Maquiagem Pro',
      category: 'Landing Page',
      desc: 'Landing page para venda de curso de maquiagem, com visual atraente e feminino, focada em conversão, apresentando benefícios do curso, prova social, conteúdo programático e chamada forte para compra.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      bg: 'linear-gradient(135deg, #5c374b 0%, #c02c20 100%)',
      url: 'https://pyjovemcatolico.github.io/Maquiagem-Pro/',
    },
    {
      id: '2',
      title: 'Marcos Vidal - Fotografia',
      category: 'Negócio Local',
      desc: 'Site completo para fotógrafo, com visual artístico e impactante, focado em portfólio de imagens, apresentação do profissional e captação de novos clientes.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      bg: 'linear-gradient(135deg, #1f1f1f 0%, #4a5f67 100%)',
      url: 'https://pyjovemcatolico.github.io/Marcos-Vidal-fotografia/',
    },
    {
      id: '3',
      title: 'Clínica Vita',
      category: 'Site Institucional',
      desc: 'Site completo para clínica hospitalar. Visual limpo e acolhedor, com apresentação institucional, especialidades médicas, equipe de profissionais, informações sobre serviços, área de agendamento, formulário de contato e elementos que transmitam segurança e confiança.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      bg: 'linear-gradient(135deg, #7f9473 0%, #d3c795 100%)',
      url: 'https://pyjovemcatolico.github.io/Clinica-Vita/',
    },
    {
      id: '4',
      title: 'Corretora Valore',
      category: 'Landing Page',
      desc: 'Landing page para corretora de imóveis, com visual moderno e confiável, focada na captação de leads, destacando oportunidades de imóveis, benefícios de investimento e chamadas estratégicas para contato.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      bg: 'linear-gradient(135deg, #d15c57 0%, #5c374b 100%)',
      url: 'https://pyjovemcatolico.github.io/Corretora-Valore/',
    },
    {
      id: '5',
      title: 'Apex Forge - Academias',
      category: 'Negócio Local',
      desc: 'Site para academia, com visual moderno e energético, destacando treinos, planos e incentivo à matrícula.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      bg: 'linear-gradient(135deg, #d9d4a8 0%, #7f9473 100%)',
      url: 'https://pyjovemcatolico.github.io/Apex-Forge-Academia/',
    },
  ];

  /* ==============================================
     UTILITÁRIOS
     ============================================== */
  function $(id) { return document.getElementById(id); }
  function $$(sel) { return document.querySelectorAll(sel); }

  /* ==============================================
     HEADER — efeito scroll
     ============================================== */
  const header = $('header') || document.querySelector('.header');
  const topBtn = $('topBtn');

  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==============================================
     BACK TO TOP
     ============================================== */
  if (topBtn) {
    topBtn.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  /* ==============================================
     HAMBURGER / MENU MOBILE
     ============================================== */
  const hamburger = $('hamburger');
  const navMenu   = $('navMenu');

  function closeMenu() {
    if (!navMenu || !hamburger) return;
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navMenu.querySelectorAll('.nav__link').forEach(link =>
      link.addEventListener('click', closeMenu)
    );

    document.addEventListener('click', e => {
      if (header && !header.contains(e.target) && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  /* ==============================================
     SMOOTH SCROLL
     ============================================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h')
      ) || 68;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth',
      });
    });
  });

  /* ==============================================
     REVEAL ON SCROLL
     ============================================== */
  const revealEls = $$('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback para browsers antigos
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ==============================================
     PORTFÓLIO — FILTRO POR CATEGORIA
     ============================================== */
  const filterBtns = $$('.portfolio__filter-btn');
  const pItems     = $$('.pitem');

  // Injetar cor de acento no hover via CSS var
  // E, se o projeto tiver URL, substituir o mockup por iframe de pré-visualização
  pItems.forEach(item => {
    const visual = item.querySelector('.pitem__visual');
    if (visual) {
      const bg = visual.style.background || '';
      if (bg) item.style.setProperty('--pitem-accent', bg);
    }

    const projectId = item.dataset.project;
    if (projectId === undefined) return;
    const p = projects.find(proj => proj.id === projectId);
    if (!p || !p.url || p.url.trim() === '') return;

    // Há URL — inserir iframe no card
    if (visual) {
      // Mantém o background como cor de fundo enquanto o iframe carrega
      visual.style.overflow = 'hidden';
      // Remove o mockup e insere o iframe (posicionado absolute via CSS)
      const mockup = visual.querySelector('.pitem__mockup');
      if (mockup) mockup.remove();
      const iframe = document.createElement('iframe');
      iframe.src = p.url;
      iframe.title = 'Preview de ' + p.title;
      iframe.loading = 'lazy';
      iframe.className = 'pitem__iframe';
      iframe.tabIndex = -1;
      const overlay = document.createElement('div');
      overlay.className = 'pitem__iframe-overlay';
      visual.appendChild(iframe);
      visual.appendChild(overlay);
    }
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      pItems.forEach(item => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.style.display = match ? '' : 'none';
      });
    });
  });

  /* ==============================================
     MODAL DO PORTFÓLIO — usa data-project
     ============================================== */
  const modalOverlay = $('modalOverlay');
  const modalContent = $('modalContent');
  const modalClose   = $('modalClose');

  function buildMockupHTML() {
    return `
      <div style="width:76%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:8px;overflow:hidden;margin:0 auto;">
        <div style="background:rgba(0,0,0,.25);padding:7px 12px;display:flex;gap:5px;">
          <span style="width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.3);display:block;"></span>
          <span style="width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.3);display:block;"></span>
          <span style="width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.3);display:block;"></span>
        </div>
        <div style="padding:14px;">
          <div style="height:48px;background:rgba(255,255,255,.18);border-radius:5px;margin-bottom:10px;"></div>
          <div style="height:7px;background:rgba(255,255,255,.22);border-radius:3px;margin-bottom:6px;width:68%;"></div>
          <div style="height:7px;background:rgba(255,255,255,.14);border-radius:3px;margin-bottom:6px;"></div>
          <div style="height:7px;background:rgba(255,255,255,.14);border-radius:3px;width:50%;margin-bottom:12px;"></div>
          <div style="height:20px;background:rgba(127,148,115,.6);border-radius:5px;width:44%;"></div>
        </div>
      </div>
    `;
  }

  function buildIframePreview(p) {
    return `
      <div class="modal-iframe-wrap" id="iframeWrap">
        <div class="modal-loading" id="iframeLoading" aria-live="polite">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          Carregando preview...
        </div>
        <iframe
          src="${p.url}"
          title="Preview de ${p.title}"
          loading="lazy"
          id="siteIframe"
        ></iframe>
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="modal-iframe-overlay modal-iframe-overlay--clickable" aria-label="Abrir ${p.title} em nova aba">
          <span class="modal-iframe-overlay__hint">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Abrir site
          </span>
        </a>
      </div>
    `;
  }

  const techTips = {
    'HTML5':              'Estrutura semântica e acessível',
    'CSS3':               'Animações e layout moderno',
    'JavaScript':         'Interatividade e lógica no browser',
    'Design Responsivo':  'Funciona em qualquer tela',
    'SEO On-page':        'Otimizado para aparecer no Google',
    'SEO Local':          'Visibilidade em buscas da sua cidade',
    'Google Maps':        'Integração com localização',
    'Formulário de Captura': 'Captura leads direto no site',
  };

  function openModal(projectId) {
    const p = projects.find(proj => proj.id === projectId);
    if (!p || !modalOverlay || !modalContent) return;

    const techHTML    = p.tech.map(t => {
      const tip = techTips[t] ? ` data-tip="${techTips[t]}"` : '';
      return `<span class="modal-tag"${tip}>${t}</span>`;
    }).join('');
    const hasUrl      = p.url && p.url.trim() !== '';
    const previewHTML = hasUrl
      ? buildIframePreview(p)
      : `<div class="modal-preview" style="background:${p.bg}" aria-hidden="true">${buildMockupHTML()}</div>`;

    modalContent.innerHTML = `
      <div class="modal-body">
        <p class="modal-eyebrow">${p.category}</p>
        <h2 class="modal-title">${p.title}</h2>
        ${previewHTML}
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-footer-row">
          <div class="modal-tags">${techHTML}</div>
          <a href="#contato" class="btn btn--primary modal-cta-btn" id="modalCtaBtn">Quero um site assim</a>
        </div>
      </div>
    `;

    // Iframe load/error sem JS inline
    const iframe = $('siteIframe');
    const loading = $('iframeLoading');
    if (iframe && loading) {
      iframe.addEventListener('load', () => { loading.style.display = 'none'; }, { once: true });
      iframe.addEventListener('error', () => { loading.textContent = 'Preview não disponível.'; }, { once: true });
    }

    const ctaBtn = $('modalCtaBtn');
    if (ctaBtn) ctaBtn.addEventListener('click', closeModal, { once: true });

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus no botão fechar para acessibilidade
    requestAnimationFrame(() => {
      if (modalClose) modalClose.focus();
    });
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    const iframe = $('siteIframe');
    if (iframe) iframe.src = 'about:blank';
  }

  // Bind nos itens do portfólio usando data-project
  pItems.forEach(item => {
    const projectId = item.dataset.project;
    if (projectId === undefined) return;

    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Ver detalhes do projeto ${item.querySelector('h3')?.textContent || ''}`);

    item.addEventListener('click', () => openModal(projectId));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(projectId);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* ==============================================
     VALIDAÇÃO DE FORMULÁRIO
     ============================================== */
  const form        = $('contactForm');
  const submitBtn   = $('submitBtn');
  const formSuccess = $('formSuccess');

  function validateEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  }

  function setFieldState(fieldId, errId, hasError) {
    const f = $(fieldId);
    const e = $(errId);
    if (f) f.classList.toggle('error', hasError);
    if (e) {
      e.classList.toggle('visible', hasError);
      e.setAttribute('aria-live', 'polite');
    }
  }

  function clearFieldError(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove('error');
    const err = $(id + 'Error');
    if (err) err.classList.remove('visible');
  }

  ['nome', 'email', 'mensagem'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('input', () => clearFieldError(id));
  });

  if (form && submitBtn) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const nome     = ($('nome')?.value || '').trim();
      const email    = ($('email')?.value || '').trim();
      const mensagem = ($('mensagem')?.value || '').trim();
      let ok = true;

      if (nome.length < 2)      { setFieldState('nome',     'nomeError',     true); ok = false; }
      else                        setFieldState('nome',     'nomeError',     false);

      if (!validateEmail(email)) { setFieldState('email',    'emailError',    true); ok = false; }
      else                        setFieldState('email',    'emailError',    false);

      if (mensagem.length < 8)  { setFieldState('mensagem', 'mensagemError', true); ok = false; }
      else                        setFieldState('mensagem', 'mensagemError', false);

      if (!ok) return;

      // Estado de loading
      const btnSpan = submitBtn.querySelector('span');
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      if (btnSpan) btnSpan.textContent = 'Enviando...';

      // Envio real via EmailJS
      // Configuração: substitua os valores abaixo pelos seus do painel EmailJS
      // SERVICE_ID: seu serviço (ex: 'service_xxxxxxx')
      // TEMPLATE_ID: seu template (ex: 'template_xxxxxxx')
      // O PUBLIC_KEY já foi inicializado no index.html
      const servico  = ($('servico')?.value || '');
      emailjs.send('service_nzg98eh', 'template_thy6int', {
        from_name:  nome,
        from_email: email,
        servico:    servico,
        mensagem:   mensagem,        
      })
      .then(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        if (btnSpan) btnSpan.textContent = 'Enviar mensagem';
        if (formSuccess) {
          formSuccess.classList.add('visible');
          formSuccess.setAttribute('role', 'status');
          setTimeout(() => formSuccess.classList.remove('visible'), 5000);
        }
      })
      .catch(() => {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        if (btnSpan) btnSpan.textContent = 'Enviar mensagem';
        alert('Erro ao enviar. Por favor, tente pelo WhatsApp ou e-mail diretamente.');
      });
    });
  }

  /* ==============================================
     NAV ACTIVE LINK (corrigido — observe as sections)
     ============================================== */
  const sections = $$('section[id]');
  const navLinks  = $$('.nav__link:not(.nav__link--cta)');

  if (sections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.getAttribute('id');
          navLinks.forEach(l =>
            l.classList.toggle('active', l.getAttribute('href') === `#${id}`)
          );
        }
      }),
      { threshold: 0.45 }
    );
    sections.forEach(s => navObserver.observe(s));
  }

  // Injetar estilo active dinamicamente
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .header.scrolled .nav__link.active { color: var(--sage-dk) !important; font-weight: 700; }
    .btn.loading { opacity: .7; pointer-events: none; }
    .modal-link--disabled { opacity: .45; cursor: default; }
    /* Tooltip das tags do modal */
    .modal-tag { position: relative; cursor: default; }
    .modal-tag[data-tip]::after {
      content: attr(data-tip);
      position: absolute;
      bottom: calc(100% + 7px);
      left: 50%;
      transform: translateX(-50%);
      background: var(--charcoal);
      color: #fff;
      font-size: .68rem;
      font-weight: 500;
      white-space: nowrap;
      padding: 5px 10px;
      border-radius: 6px;
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s ease;
      z-index: 10;
    }
    .modal-tag[data-tip]:hover::after { opacity: 1; }
  `;
  document.head.appendChild(styleEl);

  /* ==============================================
     CONTADOR ANIMADO (countUp)
     ============================================== */
  const statNums = $$('.stat-item__num[data-target]');

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Easing: ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  if (statNums.length && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          animateCount(e.target);
          countObserver.unobserve(e.target);
        }
      }),
      { threshold: 0.6 }
    );
    statNums.forEach(el => countObserver.observe(el));
  }

})();
