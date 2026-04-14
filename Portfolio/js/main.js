/* ================================================================
   PORTFOLIO — main.js
   ================================================================
   PROJECT DATA — edit this array to add your own projects.

   Each project:
   {
     id:          unique number
     title:       string
     description: string
     category:    'design' | 'dev' | 'video' | 'photo'
     media: {
       type: 'image' | 'video'
       src:  path to your file, e.g. 'assets/images/project1.jpg'
             or 'assets/videos/demo.mp4'
       poster: (video only) path to thumbnail image
     }
     tags: string[]
     link: string (optional — external URL)
   }
================================================================ */

const PROJECTS = [
  // ── Сайты — несколько скриншотов, листаются в лайтбоксе ──────────
  {
    id: 1,
    title: 'Мебельный цех',
    description: 'HTML, CSS, vanilla JS + Claude Code.',
    category: ['design', 'photo'],
    media: {
      type: 'gallery',
      images: [
        'img/1.png',
        'img/2.png',
        'img/3.png',
      ],
    },
    tags: ['HTML', 'CSS', 'Claude Code'],
  },
  {
    id: 2,
    title: 'Кофейня',
    description: 'HTML, CSS, vanilla JS + Claude Code.',
    category: ['design', 'photo'],
    media: {
      type: 'gallery',
      images: [
        'img/4.png',
      ],
    },
    tags: ['HTML', 'CSS', 'JS', 'Claude Code'],
  },

  // ── Видео ────────────────────────────────────────────────────────
  {
    id: 3,
    title: 'Школа с мультиплеером и ИИ',
    description: 'Полностековое веб-приложение с мультиплеером и искусственным интеллектом. Пользователи выбирают предметы, проходят оценку знаний и попадают в виртуальные классы, где ИИ генерирует персонализированный урок прямо во время занятия — как живой учитель у доске.',
    category: 'video',
    media: {
      type: 'vk',
      src:    'https://vkvideo.ru/video_ext.php?oid=-133270885&id=456239017&hash=a20b066452d0ce4f&hd=3',
      poster: 'img/5.png',
    },
    tags: ['Next.js 14', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth.js', 'Socket.io', 'Tailwind CSS', 'Groq API'],
  },
  {
    id: 4,
    title: 'ТГ-бот с ИИ',
    description: 'Разработал многофункционального Telegram-бота с интеграцией нескольких AI API. Бот автоматизирует рутинные задачи фрилансера и помогает быстрее находить и закрывать заказы. Реализованный функционал: Мониторинг фриланс-каналов в реальном времени с фильтрацией по ключевым словам через Telethon (userbot), Генерация откликов на вакансии с помощью Groq AI, Автоматический анализ вакансий: требования, риски, рекомендации, Улучшение деловых текстов и переводчик RU ↔ EN, Удобное inline-меню без необходимости вводить команды',
    category: ['dev', 'video'],
    media: {
      type: 'vk',
      oid:     '-133270885',
      id:      '456239018',
      poster:  'img/6.jpg',
      portrait: true,
    },
    tags: ['Python', 'python-telegram-bot', 'Telethon', 'Groq API (LLaMA 3)', 'asyncio'],
  },
];

/* ────────────────────────────────────────────
   Typewriter
──────────────────────────────────────────── */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Разрабатываю сайты',
    'Создаю Telegram-боты',
    'Работаю с Claude Code',
    'Понимаю код, который пишет AI',
  ];

  let phraseIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = phrases[phraseIdx];

    if (deleting) {
      charIdx--;
    } else {
      charIdx++;
    }

    el.textContent = current.slice(0, charIdx);

    let delay = deleting ? 50 : 90;

    if (!deleting && charIdx === current.length) {
      delay = 2000;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  }

  setTimeout(tick, 800);
}

/* ────────────────────────────────────────────
   Counter animation
──────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1600;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target);
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ────────────────────────────────────────────
   Scroll reveal
──────────────────────────────────────────── */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      // Stagger siblings
      const siblings = Array.from(
        entry.target.parentElement.querySelectorAll('.reveal:not(.is-visible)')
      );
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('is-visible');
      }, idx * 60);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ────────────────────────────────────────────
   Navigation
──────────────────────────────────────────── */
function initNav() {
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  // Mobile toggle
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on link click
  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
}

/* ────────────────────────────────────────────
   Custom cursor
──────────────────────────────────────────── */
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let mx = -100, my = -100;
  let cx = -100, cy = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
  }, { passive: true });

  function animateCursor() {
    cx += (mx - cx) * 0.28;
    cy += (my - cy) * 0.28;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  // Hover glow-up on interactive elements
  const interactive = 'a, button, .gallery-card, .filter-btn, .skill-tag';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactive)) cursor.classList.add('is-hovering');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactive)) cursor.classList.remove('is-hovering');
  });

  // Hide when mouse leaves the page
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });

  // Hide when clicking scrollbar
  let scrollbarActive = false;
  document.addEventListener('mousedown', e => {
    if (e.clientX >= document.documentElement.clientWidth) {
      scrollbarActive = true;
      cursor.style.opacity = '0';
    }
  });
  window.addEventListener('mouseup', () => {
    if (!scrollbarActive) return;
    scrollbarActive = false;
    cursor.style.opacity = '1';
  });
}

/* ────────────────────────────────────────────
   Gallery — render + filter
──────────────────────────────────────────── */
const CATEGORY_PLACEHOLDER = {
  design: 'ph-design',
  dev:    'ph-dev',
  video:  'ph-video',
  photo:  'ph-photo',
};

function buildCard(project) {
  const { id, title, category, media, tags } = project;
  const primaryCategory = Array.isArray(category) ? category[0] : category;
  const phClass = CATEGORY_PLACEHOLDER[primaryCategory] || 'ph-design';

  let thumbHtml = '';

  if (media.type === 'gallery') {
    const images = (media.images || []).filter(Boolean);
    const cover  = images[0];
    thumbHtml = cover
      ? `<img class="gallery-card__img" src="${cover}" alt="${title}" loading="lazy">`
      : `<div class="gallery-card__placeholder ${phClass}"></div>`;
    if (images.length > 1) {
      thumbHtml += `
        <div class="gallery-card__badge" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="14" height="14" rx="2" stroke="currentColor" stroke-width="2"/>
            <path d="M6 2h14a2 2 0 012 2v14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          ${images.length}
        </div>`;
    }
  } else if (media.type === 'video' || media.type === 'youtube' || media.type === 'vk') {
    const thumbImg = media.poster
      ? `<img class="gallery-card__img" src="${media.poster}" alt="${title}" loading="lazy">`
      : `<div class="gallery-card__placeholder ${phClass}"></div>`;
    thumbHtml = `
      ${thumbImg}
      <div class="gallery-card__play" aria-hidden="true">
        <div class="gallery-card__play-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </div>`;
  } else {
    thumbHtml = `<div class="gallery-card__placeholder ${phClass}"></div>`;
  }

  const tagsHtml = tags.map(t => `<span class="gallery-card__tag">${t}</span>`).join('');

  const article = document.createElement('article');
  article.className = 'gallery-card';
  article.setAttribute('role', 'listitem');
  article.setAttribute('tabindex', '0');
  article.setAttribute('aria-label', `Открыть проект: ${title}`);
  article.dataset.id = id;
  article.dataset.category = Array.isArray(category) ? category.join(',') : category;

  article.innerHTML = `
    <div class="gallery-card__thumb">
      ${thumbHtml}
      <div class="gallery-card__overlay" aria-hidden="true">
        <span class="gallery-card__overlay-open">
          Открыть
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </div>
    </div>
    <div class="gallery-card__meta">
      <h3 class="gallery-card__title">${title}</h3>
      <div class="gallery-card__tags">${tagsHtml}</div>
    </div>`;

  return article;
}

let activeFilter = 'all';
let visibleProjects = [];

function renderGallery(filter) {
  const gallery = document.getElementById('gallery');
  const empty   = document.getElementById('galleryEmpty');

  visibleProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p =>
        Array.isArray(p.category)
          ? p.category.includes(filter)
          : p.category === filter);

  gallery.innerHTML = '';

  if (visibleProjects.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  visibleProjects.forEach((project, i) => {
    const card = buildCard(project);
    gallery.appendChild(card);

    // Staggered entrance
    setTimeout(() => {
      requestAnimationFrame(() => card.classList.add('is-visible'));
    }, i * 70);

    // Open lightbox on click / Enter
    card.addEventListener('click', () => openLightbox(i));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(i);
      }
    });
  });
}

function initFilter() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;

      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      renderGallery(activeFilter);
    });
  });
}

/* ────────────────────────────────────────────
   Lightbox
──────────────────────────────────────────── */
// lbProjIdx — какой проект открыт
// lbImgIdx  — какое фото внутри галереи показывается
let lbProjIdx = 0;
let lbImgIdx  = 0;

function openLightbox(projIdx) {
  lbProjIdx = projIdx;
  lbImgIdx  = 0;
  document.getElementById('lightbox').hidden = false;
  document.body.style.overflow = 'hidden';
  renderLightboxContent();
  setTimeout(() => document.getElementById('lightboxClose').focus(), 50);
}

function closeLightbox() {
  document.getElementById('lightbox').hidden = true;
  document.body.style.overflow = '';
  document.getElementById('lightboxMedia').querySelectorAll('video').forEach(v => v.pause());
}

function renderLightboxContent() {
  const project = visibleProjects[lbProjIdx];
  const mediaEl   = document.getElementById('lightboxMedia');
  const infoEl    = document.getElementById('lightboxInfo');
  const counterEl = document.getElementById('lightboxCounter');
  const prevBtn   = document.getElementById('lightboxPrev');
  const nextBtn   = document.getElementById('lightboxNext');

  mediaEl.querySelectorAll('video').forEach(v => v.pause());
  mediaEl.classList.remove('has-video');

  if (project.media.type === 'gallery') {
    const images = (project.media.images || []).filter(Boolean);
    const total  = images.length;

    // Counter
    counterEl.textContent = total > 1 ? `${lbImgIdx + 1} / ${total}` : '';

    // Nav arrows — navigate between photos
    prevBtn.style.visibility = lbImgIdx > 0          ? 'visible' : 'hidden';
    nextBtn.style.visibility = lbImgIdx < total - 1  ? 'visible' : 'hidden';

    // Image or placeholder
    if (total > 0) {
      mediaEl.innerHTML = `<img src="${images[lbImgIdx]}"
        alt="${project.title} — фото ${lbImgIdx + 1} из ${total}" loading="lazy">`;
    } else {
      const primaryCat0 = Array.isArray(project.category) ? project.category[0] : project.category;
      const ph = CATEGORY_PLACEHOLDER[primaryCat0] || 'ph-design';
      mediaEl.innerHTML = `<div class="${ph}" style="width:100%;aspect-ratio:16/9;
        display:flex;align-items:center;justify-content:center;
        color:rgba(255,255,255,0.12);font-size:64px;font-family:var(--font-display)">
        ${project.title.charAt(0)}</div>`;
    }

  } else if (project.media.type === 'vk') {
    counterEl.textContent = '';
    prevBtn.style.visibility = 'hidden';
    nextBtn.style.visibility = 'hidden';

    const { oid, id, src: mediaSrc, portrait } = project.media;
    const src = mediaSrc || `https://vk.com/video_ext.php?oid=${oid}&id=${id}&hd=2`;
    const iframeStyle = portrait
      ? 'width:min(360px,90vw);height:min(640px,70vh);'
      : 'width:min(90vw,960px);height:min(calc(min(90vw,960px)*9/16),54vh);';

    mediaEl.innerHTML = `
      <iframe
        src="${src}"
        style="${iframeStyle}display:block;border:0;border-radius:var(--r-md);"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowfullscreen>
      </iframe>`;

    // Когда мышь уходит в iframe — mousemove перестаёт стрелять в родителе,
    // кружок зависает. Прячем его на входе, возвращаем на выходе.
    const iframe = mediaEl.querySelector('iframe');
    const cursorDot = document.getElementById('cursor');
    if (iframe && cursorDot) {
      iframe.addEventListener('mouseenter', () => { cursorDot.style.opacity = '0'; });
      iframe.addEventListener('mouseleave', () => { cursorDot.style.opacity = '1'; });
    }
  }

  // Info panel
  const tagsHtml = project.tags.map(t => `<span class="lightbox__tag">${t}</span>`).join('');
  const linkHtml = project.link
    ? `<a href="${project.link}" target="_blank" rel="noopener"
         class="btn btn--ghost" style="margin-top:12px;font-size:13px;padding:8px 16px;">
         Открыть сайт ↗</a>`
    : '';

  infoEl.innerHTML = `
    <h2 class="lightbox__title">${project.title}</h2>
    <p class="lightbox__desc">${project.description}</p>
    <div class="lightbox__tags">${tagsHtml}</div>
    ${linkHtml}`;
}

/* ────────────────────────────────────────────
   Custom video controls
──────────────────────────────────────────── */
function setupVideoControls(vid) {
  const wrap    = vid.closest('.vid-wrap');
  const playBtn = wrap.querySelector('.vid-play');
  const seekBar = wrap.querySelector('.vid-seek');
  const timeEl  = wrap.querySelector('.vid-time');
  const fsBtn   = wrap.querySelector('.vid-fs');

  // Fit wrap exactly inside the media container so controls aren't clipped
  requestAnimationFrame(() => {
    const mediaEl = document.getElementById('lightboxMedia');
    const availH  = mediaEl ? mediaEl.getBoundingClientRect().height : 0;
    if (availH > 0) wrap.style.maxHeight = availH + 'px';
  });

  function fmt(t) {
    if (!isFinite(t)) return '–:––';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateTime() {
    const cur = vid.currentTime;
    const dur = vid.duration;
    timeEl.textContent = `${fmt(cur)} / ${fmt(dur)}`;
    if (isFinite(dur) && dur > 0) {
      seekBar.value = (cur / dur) * 100;
    }
  }

  vid.addEventListener('play',  () => { playBtn.innerHTML = '⏸'; });
  vid.addEventListener('pause', () => { playBtn.innerHTML = '▶'; });
  vid.addEventListener('timeupdate', updateTime);
  vid.addEventListener('loadedmetadata', updateTime);

  playBtn.addEventListener('click', () => {
    if (vid.paused) vid.play(); else vid.pause();
  });

  seekBar.addEventListener('input', () => {
    if (isFinite(vid.duration)) {
      vid.currentTime = (seekBar.value / 100) * vid.duration;
    }
  });

  fsBtn.addEventListener('click', () => {
    const el = vid.requestFullscreen ? vid : wrap;
    if (el.requestFullscreen)       el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  });
}

function initLightbox() {
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);

  document.getElementById('lightboxPrev').addEventListener('click', () => {
    if (lbImgIdx > 0) { lbImgIdx--; renderLightboxContent(); }
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    const images = (visibleProjects[lbProjIdx].media.images || []).filter(Boolean);
    if (lbImgIdx < images.length - 1) { lbImgIdx++; renderLightboxContent(); }
  });

  document.addEventListener('keydown', e => {
    if (document.getElementById('lightbox').hidden) return;
    if (e.key === 'Escape') { closeLightbox(); return; }

    const project = visibleProjects[lbProjIdx];
    if (project.media.type !== 'gallery') return;

    const images = (project.media.images || []).filter(Boolean);
    if (e.key === 'ArrowLeft'  && lbImgIdx > 0)               { lbImgIdx--; renderLightboxContent(); }
    if (e.key === 'ArrowRight' && lbImgIdx < images.length - 1) { lbImgIdx++; renderLightboxContent(); }
  });
}

/* ────────────────────────────────────────────
   Init
──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCursor();
  initTypewriter();
  initCounters();
  initReveal();
  renderGallery('all');
  initFilter();
  initLightbox();
});
