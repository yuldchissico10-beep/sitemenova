(() => {
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 32) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Portfolio Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Case Study Modal Data
  const PROJECTS = {
    novapay: {
      category: 'App iOS & Android • Fintech',
      title: 'NovaPay — Carteira Digital & Investimentos',
      image: 'assets/images/project-app.jpg',
      summary: 'Redesenho completo da experiência mobile e arquitetura de aplicativo nativo para simplificar transferências, Pix e investimentos em um só lugar.',
      metrics: [
        { value: '+340%', label: 'Novos cadastros em 90 dias' },
        { value: '4.9 ★', label: 'Nota na App Store & Play' },
        { value: '52 seg', label: 'Tempo médio de onboarding' }
      ],
      challenge: 'O aplicativo anterior sofria com abandono de 64% durante a criação de conta e interface confusa para usuários iniciantes.',
      solution: 'Criamos um fluxo de onboarding em 3 etapas com biometria, design system em modo escuro de alto contraste e micro-interações fluidas.',
      deliverables: ['UI/UX Design', 'App iOS & Android', 'Design System', 'Motion UI']
    },
    aether: {
      category: 'Website & SaaS • Tecnologia',
      title: 'Aether Cloud — Site & Dashboard SaaS',
      image: 'assets/images/project-web.jpg',
      summary: 'Reposicionamento digital de uma plataforma B2B de infraestrutura em nuvem com foco em geração de demos qualificadas.',
      metrics: [
        { value: '4.8%', label: 'Taxa de conversão em leads' },
        { value: '99/100', label: 'Score de performance Web' },
        { value: '-41%', label: 'Redução no CAC' }
      ],
      challenge: 'Comunicar uma tecnologia complexa de forma visual, rápida e persuasiva para diretores de tecnologia e fundadores.',
      solution: 'Desenvolvemos um site editorial de carregamento instantâneo, calculadora interativa de ROI e painel demonstrativo ao vivo.',
      deliverables: ['Website Institucional', 'Copywriting', 'Dashboard UI', 'SEO Técnico']
    },
    kuro: {
      category: 'Branding & Design • Beleza',
      title: 'Kuro Skincare — Rebranding & Embalagens',
      image: 'assets/images/project-design.jpg',
      summary: 'Construção de identidade visual minimalista e sistema de embalagens para marca de skincare premium.',
      metrics: [
        { value: '+180%', label: 'Aumento no ticket médio' },
        { value: '12 SKUs', label: 'Linha completa embalada' },
        { value: '3.4x', label: 'Crescimento em recompra' }
      ],
      challenge: 'A marca precisava se destacar em prateleiras e no e-commerce com aparência de estúdio internacional.',
      solution: 'Tipografia sob medida, acabamentos táteis em preto fosco com detalhes em coral, e kit completo de social media.',
      deliverables: ['Identidade Visual', 'Embalagens 3D', 'Brandbook', 'Direção de Arte']
    },
    aura: {
      category: 'Gestão de Instagram • Moda',
      title: 'Studio Aura — Crescimento Orgânico no IG',
      image: 'assets/images/project-instagram.svg',
      summary: 'Assessoria completa de Instagram: planejamento editorial, design de carrosséis e automação de Direct.',
      metrics: [
        { value: '+85 mil', label: 'Seguidores orgânicos em 6 meses' },
        { value: '6.2M', label: 'Alcance mensal médio' },
        { value: '+220%', label: 'Vendas originadas pelo IG' }
      ],
      challenge: 'Perfil estagnado com baixo alcance e dependência exclusiva de mídia paga para gerar vendas.',
      solution: 'Calendário de séries recorrentes, identidade visual magnética no feed e funil de conversão no Direct.',
      deliverables: ['Gestão Mensal', 'Design de Feed', 'Carrosséis', 'Social BI']
    },
    veloce: {
      category: 'Site & Sistema • Automotivo',
      title: 'Veloce Motors — Showroom Interativo',
      image: 'assets/images/project-web.jpg',
      summary: 'Showroom digital premium com comparador interativo de modelos e agendamento instantâneo de test-drive.',
      metrics: [
        { value: '3.2x', label: 'Mais agendamentos qualificados' },
        { value: '4m 12s', label: 'Tempo médio na página' },
        { value: '100%', label: 'Integrado ao CRM' }
      ],
      challenge: 'Levar a sensação de exclusividade da concessionária física para a tela do celular do comprador.',
      solution: 'Páginas individuais por modelo com ficha interativa, simulador e integração direta com WhatsApp Business.',
      deliverables: ['Web App', 'Design System', 'Integração CRM', 'UI/UX']
    },
    nord: {
      category: 'Design + Instagram • Arquitetura',
      title: 'Nord Studio — Marca & Posicionamento',
      image: 'assets/images/project-design.jpg',
      summary: 'Identidade visual minimalista aplicada a apresentações, portfólio digital e grade editorial no Instagram.',
      metrics: [
        { value: '+240%', label: 'Pedidos de orçamento' },
        { value: '18', label: 'Projetos fechados pelo IG' },
        { value: '4.9 ★', label: 'Avaliação dos clientes' }
      ],
      challenge: 'Comunicar o padrão arquitetônico de alto nível do escritório em todos os pontos de contato digitais.',
      solution: 'Sistema de design monocromático, templates de carrosséis e guia editorial para o perfil.',
      deliverables: ['Branding', 'Identidade Visual', 'Gestão de Instagram', 'Portfólio Web']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalMetrics = document.getElementById('modalMetrics');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalDeliverables = document.getElementById('modalDeliverables');
  const modalCta = document.getElementById('modalCta');

  const openModal = (key) => {
    const data = PROJECTS[key];
    if (!data) return;

    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;

    modalMetrics.innerHTML = data.metrics
      .map((m) => `<div class="modal-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`)
      .join('');

    modalDeliverables.innerHTML = data.deliverables
      .map((d) => `<span>${d}</span>`)
      .join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });

  modalClose?.addEventListener('click', closeModal);
  modalCta?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // Service pills multi-select in contact form
  const servicePills = document.querySelectorAll('#servicePills .pill');
  servicePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
    });
  });

  // Contact form submission feedback
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const selectedServices = Array.from(document.querySelectorAll('#servicePills .pill.active')).map(
      (el) => el.dataset.service
    );
    const name = document.getElementById('clientName').value.trim();

    formFeedback.textContent = `Obrigado, ${name || 'parceiro'}! Recebemos seu pedido (${
      selectedServices.length ? selectedServices.join(', ') : 'Projeto Digital'
    }). Nossa equipe entrará em contato em até 2 horas úteis.`;
    contactForm.reset();
  });
})();
