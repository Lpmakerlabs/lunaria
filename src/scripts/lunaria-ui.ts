function initLunariaUI(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0. Scroll-reveal motion layer (progressive enhancement, transform + opacity only)
  const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!prefersReduced && 'IntersectionObserver' in window && revealNodes.length > 0) {
    document.documentElement.classList.add('js-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay;
            if (delay) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add('is-visible');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    revealNodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.classList.add('is-visible');
      } else {
        observer.observe(node);
      }
    });
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  // 1. Mobile Navigation Drawer
  const navToggle = document.getElementById('mobile-nav-toggle') as HTMLButtonElement | null;
  const navDrawer = document.getElementById('mobile-nav-drawer') as HTMLElement | null;
  const iconOpen = document.getElementById('mobile-nav-icon-open');
  const iconClose = document.getElementById('mobile-nav-icon-close');

  const setDrawerOpen = (open: boolean) => {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    navDrawer.hidden = !open;
    iconOpen?.classList.toggle('hidden', open);
    iconClose?.classList.toggle('hidden', !open);
  };

  navToggle?.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isExpanded);
  });

  document.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
      navToggle.focus();
    }
  });

  const desktopNavQuery = window.matchMedia('(min-width: 1024px)');
  desktopNavQuery.addEventListener('change', (event) => {
    if (event.matches && navToggle?.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
    }
  });

  // 1b. Auto-hide sticky navbar on scroll down, reveal on scroll up
  const siteHeader = document.getElementById('site-header') as HTMLElement | null;
  if (siteHeader) {
    let lastScrollY = Math.max(0, window.scrollY);
    let scrollTicking = false;

    const setHeaderHidden = (hidden: boolean) => {
      siteHeader.classList.toggle('-translate-y-full', hidden);
    };

    const updateHeaderVisibility = () => {
      scrollTicking = false;
      const currentY = Math.max(0, window.scrollY);
      const isDrawerOpen = navToggle?.getAttribute('aria-expanded') === 'true';
      const hasFocusWithin = siteHeader.contains(document.activeElement);

      if (currentY <= 24 || isDrawerOpen || hasFocusWithin) {
        setHeaderHidden(false);
        lastScrollY = currentY;
        return;
      }

      const delta = currentY - lastScrollY;
      const hideThreshold = siteHeader.offsetHeight || 100;

      if (delta > 6 && currentY > hideThreshold) {
        setHeaderHidden(true);
        lastScrollY = currentY;
      } else if (delta < -6) {
        setHeaderHidden(false);
        lastScrollY = currentY;
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateHeaderVisibility);
        }
      },
      { passive: true },
    );

    siteHeader.addEventListener('focusin', () => {
      setHeaderHidden(false);
    });
  }

  // 2. Video Experience & Hero Banner Controls + prefers-reduced-motion
  interface VideoControlConfig {
    video: HTMLVideoElement | null;
    playBtn: HTMLButtonElement | null;
    iconPause: Element | null;
    iconPlay: Element | null;
    playLabel: Element | null;
    playActiveText: string;
    playPausedText: string;
    muteBtn?: HTMLButtonElement | null;
    iconMuted?: Element | null;
    iconUnmuted?: Element | null;
    muteLabel?: Element | null;
    reducedMotionNote?: Element | null;
  }

  const bindVideoControls = (cfg: VideoControlConfig): void => {
    const { video, playBtn, iconPause, iconPlay, playLabel, playActiveText, playPausedText } = cfg;
    if (!video) return;

    const syncPlayUI = (isPlaying: boolean) => {
      if (!playBtn) return;
      playBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      iconPause?.classList.toggle('hidden', !isPlaying);
      iconPlay?.classList.toggle('hidden', isPlaying);
      if (playLabel) {
        playLabel.textContent = isPlaying ? playActiveText : playPausedText;
      }
    };

    const syncMuteUI = (isMuted: boolean) => {
      if (!cfg.muteBtn) return;
      cfg.muteBtn.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
      cfg.iconMuted?.classList.toggle('hidden', !isMuted);
      cfg.iconUnmuted?.classList.toggle('hidden', isMuted);
      if (cfg.muteLabel) {
        cfg.muteLabel.textContent = isMuted ? 'Activar audio' : 'Silenciar audio';
      }
    };

    const attemptPlay = () => {
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(() => syncPlayUI(!video.paused)).catch(() => syncPlayUI(!video.paused));
      } else {
        syncPlayUI(!video.paused);
      }
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    video.addEventListener('play', () => syncPlayUI(true));
    video.addEventListener('pause', () => syncPlayUI(false));

    const applyMotionPreference = (reduced: boolean) => {
      if (reduced) {
        video.pause();
        syncPlayUI(!video.paused);
        cfg.reducedMotionNote?.classList.remove('hidden');
      } else {
        cfg.reducedMotionNote?.classList.add('hidden');
        attemptPlay();
      }
    };

    syncPlayUI(!video.paused);
    applyMotionPreference(motionQuery.matches);
    syncMuteUI(video.muted);

    motionQuery.addEventListener('change', (e) => {
      applyMotionPreference(e.matches);
    });

    playBtn?.addEventListener('click', () => {
      if (video.paused) {
        attemptPlay();
      } else {
        video.pause();
        syncPlayUI(!video.paused);
      }
    });

    cfg.muteBtn?.addEventListener('click', () => {
      video.muted = !video.muted;
      syncMuteUI(video.muted);
    });
  };

  bindVideoControls({
    video: document.getElementById('lunaria-hero-banner-video') as HTMLVideoElement | null,
    playBtn: null,
    iconPause: null,
    iconPlay: null,
    playLabel: null,
    playActiveText: '',
    playPausedText: '',
  });

  bindVideoControls({
    video: document.getElementById('lunaria-class-video') as HTMLVideoElement | null,
    playBtn: document.getElementById('video-toggle-play') as HTMLButtonElement | null,
    iconPause: document.getElementById('video-icon-pause'),
    iconPlay: document.getElementById('video-icon-play'),
    playLabel: document.getElementById('video-play-label'),
    playActiveText: 'Pausar video',
    playPausedText: 'Reproducir video',
    muteBtn: document.getElementById('video-toggle-mute') as HTMLButtonElement | null,
    iconMuted: document.getElementById('video-icon-muted'),
    iconUnmuted: document.getElementById('video-icon-unmuted'),
    muteLabel: document.getElementById('video-mute-label'),
    reducedMotionNote: document.getElementById('video-reduced-motion-note'),
  });

  // 3. Schedule Day Tabs (mobile) & Shift Filter
  const dayTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-day-tab]'));
  const dayPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-day-panel]'));

  const activateDayTab = (targetDay: string) => {
    dayTabs.forEach((t) => {
      const active = t.dataset.dayTab === targetDay;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    dayPanels.forEach((panel) => {
      const active = panel.dataset.dayPanel === targetDay;
      panel.classList.toggle('hidden', !active);
      panel.classList.toggle('block', active);
      if (!active) {
        panel.classList.add('md:block');
      }
    });
  };

  dayTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.dayTab) activateDayTab(tab.dataset.dayTab);
    });

    tab.addEventListener('keydown', (e) => {
      let nextIdx: number | null = null;
      if (e.key === 'ArrowRight') {
        nextIdx = (idx + 1) % dayTabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIdx = (idx - 1 + dayTabs.length) % dayTabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = dayTabs.length - 1;
      }
      if (nextIdx === null) return;
      e.preventDefault();
      const nextTab = dayTabs[nextIdx];
      if (nextTab?.dataset.dayTab) {
        activateDayTab(nextTab.dataset.dayTab);
        nextTab.focus();
      }
    });
  });

  const shiftButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-shift-filter]'));

  shiftButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.shiftFilter ?? 'all';
      shiftButtons.forEach((b) => {
        const active = b.dataset.shiftFilter === filter;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      dayPanels.forEach((panel) => {
        const slots = Array.from(panel.querySelectorAll<HTMLElement>('[data-slot-period]'));
        let visibleCount = 0;
        slots.forEach((slot) => {
          const matches = filter === 'all' || slot.dataset.slotPeriod === filter;
          slot.classList.toggle('hidden', !matches);
          if (matches) visibleCount += 1;
        });

        const countEl = panel.querySelector<HTMLElement>('[data-day-count]');
        if (countEl) {
          countEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'turno' : 'turnos'}`;
        }

        const listEl = panel.querySelector<HTMLElement>('[data-day-list]');
        if (listEl) {
          listEl.classList.toggle('hidden', visibleCount === 0);
        }

        const emptyEl = panel.querySelector<HTMLElement>('[data-day-empty]');
        if (emptyEl) {
          emptyEl.classList.toggle('hidden', visibleCount > 0);
        }
      });
    });
  });

  // 4. App Sigue Fit Accessible Tabs
  const appTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-app-tab]'));
  const appPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-app-panel]'));

  const activateAppTab = (targetId: string) => {
    appTabs.forEach((t) => {
      const active = t.dataset.appTab === targetId;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    appPanels.forEach((p) => {
      p.hidden = p.dataset.appPanel !== targetId;
    });
  };

  appTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.appTab) activateAppTab(tab.dataset.appTab);
    });

    tab.addEventListener('keydown', (e) => {
      let nextIdx: number | null = null;
      if (e.key === 'ArrowRight') {
        nextIdx = (idx + 1) % appTabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIdx = (idx - 1 + appTabs.length) % appTabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = appTabs.length - 1;
      }
      if (nextIdx === null) return;
      e.preventDefault();
      const nextTab = appTabs[nextIdx];
      if (nextTab?.dataset.appTab) {
        activateAppTab(nextTab.dataset.appTab);
        nextTab.focus();
      }
    });
  });

  // 5. Services Detail Modal (<dialog>)
  const serviceOpenButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-service-open]'));
  const serviceDialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[data-service-modal]'));

  serviceOpenButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.serviceOpen;
      if (!id) return;
      const dialog = document.querySelector<HTMLDialogElement>(`dialog[data-service-modal="${id}"]`);
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    });
  });

  serviceDialogs.forEach((dialog) => {
    const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-service-modal-close]');
    closeBtn?.addEventListener('click', () => {
      dialog.close();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    const modalTabs = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-modal-tab]'));
    const modalPanels = Array.from(dialog.querySelectorAll<HTMLElement>('[data-modal-panel]'));
    if (modalTabs.length > 0 && modalPanels.length > 0) {
      modalTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.modalTab;
          if (!target) return;
          modalTabs.forEach((btn) => {
            btn.setAttribute('aria-selected', btn === tab ? 'true' : 'false');
          });
          modalPanels.forEach((panel) => {
            panel.hidden = panel.dataset.modalPanel !== target;
          });
        });
      });
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLunariaUI);
} else {
  initLunariaUI();
}
