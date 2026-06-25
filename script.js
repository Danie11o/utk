/* ============================================================
   KOMPUTER OD ŚRODKA — UTK
   script.js — Główny skrypt JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. PASEK POSTĘPU SCROLLOWANIA ─────────────────────── */
  const progressBar = document.getElementById('progress-bar');

  if (progressBar) {
    const updateProgress = () => {
      const scrollTop    = window.scrollY;
      const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
      const progress     = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(progress, 100)}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ── 2. BURGER MENU ─────────────────────────────────────── */
  const burger      = document.getElementById('burger');
  const menuDrawer  = document.getElementById('menu-drawer');
  const menuOverlay = document.getElementById('menu-overlay');

  const openMenu = () => {
    burger?.classList.add('open');
    menuDrawer?.classList.add('open');
    menuOverlay?.classList.add('visible');
    document.body.style.overflow = 'hidden';
    burger?.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    burger?.classList.remove('open');
    menuDrawer?.classList.remove('open');
    menuOverlay?.classList.remove('visible');
    document.body.style.overflow = '';
    burger?.setAttribute('aria-expanded', 'false');
  };

  burger?.addEventListener('click', () => {
    if (menuDrawer?.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menuOverlay?.addEventListener('click', closeMenu);

  /* Podświetl aktywny link w menu */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu-nav-list a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── 3. TRYB PREZENTACYJNY ──────────────────────────────── */
  const btnPresent = document.getElementById('btn-present');

  function updatePresentBtn(active) {
    if (!btnPresent) return;
    btnPresent.querySelector('.present-label').textContent =
      active ? 'Wyjdź z rzutnika' : 'Rzutnik';
    btnPresent.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  function togglePresent() {
    const isActive = document.body.classList.toggle('presentation-mode');
    btnPresent?.classList.toggle('active', isActive);
    updatePresentBtn(isActive);
  }

  btnPresent?.addEventListener('click', togglePresent);

  // Klawisz P przełącza tryb — wygodne na rzutniku bez myszy
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeMenu(); return; }
    // P tylko gdy nie piszemy w polu tekstowym
    if (e.key === 'p' || e.key === 'P') {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') togglePresent();
    }
  });

  /* ── 4. DIAGNOSTYKA — ACCORDION ─────────────────────────── */
  document.querySelectorAll('.diag-header').forEach(header => {
    header.addEventListener('click', () => {
      const item    = header.closest('.diag-item');
      const isOpen  = item.classList.contains('open');

      // Zamknij wszystkie inne (opcjonalne — tylko jeden na raz)
      // Odkomentuj poniżej jeśli chcesz tryb "tylko jeden otwarty":
      // document.querySelectorAll('.diag-item.open').forEach(i => i.classList.remove('open'));

      item.classList.toggle('open', !isOpen);
    });
  });

  /* ── 5. FADE-IN przy ładowaniu strony ───────────────────── */
  // Realizowane przez CSS (animation: fadeIn na .page-wrapper)
  // Tutaj obsługujemy fade-out przy kliknięciu linku

  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');

    // Tylko linki do lokalnych stron HTML, nie do kotwic
    if (
      !href.startsWith('#') &&
      !href.startsWith('http') &&
      !href.startsWith('mailto') &&
      href.endsWith('.html')
    ) {
      link.addEventListener('click', (e) => {
        // Nie blokuj jeśli Ctrl/Cmd kliknięcie (nowa zakładka)
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        const target = href;

        document.querySelector('.page-wrapper')?.animate(
          [{ opacity: 1, transform: 'translateY(0)' },
           { opacity: 0, transform: 'translateY(-6px)' }],
          { duration: 250, easing: 'ease', fill: 'forwards' }
        );

        setTimeout(() => { window.location.href = target; }, 240);
      });
    }
  });

  /* ── 6. SMOOTH SCROLL dla kotwic ───────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});