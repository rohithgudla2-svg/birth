/**
 * =====================================================================
 *  SCRAPBOOK INTERACTIVITY (NO COUNTDOWN — BIRTHDAY CELEBRATION EDITION)
 *  Reads all content from `window.SCRAPBOOK_CONFIG` (memories.js).
 * =====================================================================
 */

(() => {
  const cfg = window.SCRAPBOOK_CONFIG;
  if (!cfg) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const POLAROID_TILTS = [-2.6, 1.9, -1.3, 2.4, -2.0, 1.5, -1.7, 2.8, -2.2];
  const TAPE_STYLES = ["blush", "sage", "honey", "dusty"];

  // Delicate inline SVG motifs for placeholder cards & flip cards
  const MOTIF_SVGS = {
    hearts: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 38s-14-8.5-14-18.5C10 14.5 14 11 19 11c2.7 0 5 1.6 5 1.6s2.3-1.6 5-1.6c5 0 9 3.5 9 8.5C38 29.5 24 38 24 38z"/></svg>`,
    sparkles: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 7l3.2 10.8L38 21l-10.8 3.2L24 35l-3.2-10.8L10 21l10.8-3.2L24 7z"/><path d="M36 33l1.2 3.8L41 38l-3.8 1.2L36 43l-1.2-3.8L31 38l3.8-1.2L36 33z"/><path d="M12 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"/></svg>`,
    coffee: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 21h22v11a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9V21z"/><path d="M32 23h4a4 4 0 0 1 0 8h-4"/><path d="M16 14c0-2 2-3 2-5M22 14c0-2 2-3 2-5M28 14c0-2 2-3 2-5"/></svg>`,
    stars: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M27.5 10A13.5 13.5 0 1 0 38 28.5 10.5 10.5 0 1 1 27.5 10z"/><circle cx="34" cy="14" r="1.4" fill="currentColor"/><circle cx="29" cy="19" r="1" fill="currentColor"/></svg>`,
    compass: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="15"/><path d="M29 19l-3.5 8.5L17 31l3.5-8.5L29 19z"/></svg>`,
    sun: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="7.5"/><path d="M24 7v4M24 37v4M7 24h4M37 24h4M12 12l2.8 2.8M33.2 33.2L36 36M36 12l-2.8 2.8M14.8 33.2L12 36"/></svg>`,
    leaf: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 37C12 20 22 10 38 10c0 16-10 27-26 27z"/><path d="M12 37c6-8 13-14 20-19"/></svg>`,
    camera: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="15" width="32" height="22" rx="4"/><path d="M17 15l2.5-4h9L31 15"/><circle cx="24" cy="26" r="6"/><circle cx="34" cy="21" r="1.2" fill="currentColor"/></svg>`,
    cloud: `<svg class="placeholder-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 31h19a7 7 0 0 0 .8-13.9A10 10 0 0 0 15.6 15 6.5 6.5 0 0 0 15 31z"/><path d="M17 36l-1.5 4M24 36l-1.5 4M31 36l-1.5 4"/></svg>`,
  };

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined && text !== null) el.textContent = text;
  };

  function createPhotoFrame(item, options = {}) {
    const { wide = false, eager = false } = options;
    const frame = document.createElement("div");
    frame.className = wide ? "photo-frame photo-frame--wide" : "photo-frame";

    const buildPlaceholder = () => {
      const ph = document.createElement("div");
      ph.className = `photo-placeholder photo-placeholder--${item.palette || "cream"}`;
      ph.innerHTML = MOTIF_SVGS[item.motif] || MOTIF_SVGS.hearts;

      const hint = document.createElement("span");
      hint.className = "placeholder-hint";
      hint.textContent = "Add your photo here";

      const fileBadge = document.createElement("code");
      fileBadge.className = "placeholder-file";
      fileBadge.textContent = item.image || "photos/memory.jpg";

      ph.append(hint, fileBadge);
      return ph;
    };

    if (!item.image) {
      frame.appendChild(buildPlaceholder());
      return frame;
    }

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.caption || item.title || "Shared memory";
    if (!eager) img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      img.remove();
      frame.appendChild(buildPlaceholder());
    }, { once: true });

    frame.appendChild(img);
    return frame;
  }

  /* =================================================================
     1. CONFETTI BURST ENGINE (warm romantic palette)
     ================================================================= */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  let confettiPieces = [];
  let confettiRaf = null;

  const resizeCanvas = () => {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const CONFETTI_COLORS = [
    "#b86259", // rosewood
    "#c79243", // antique gold
    "#eccbc4", // blush
    "#73886b", // sage
    "#f4d28b", // soft shimmer
    "#fffdf9", // cream paper
  ];

  function launchConfetti(count = 95, originY = 0.25) {
    if (!ctx || prefersReducedMotion) return;
    resizeCanvas();

    const w = confettiCanvas.width;
    const h = confettiCanvas.height;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 6.8;
      confettiPieces.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.8),
        vy: Math.sin(angle) * speed - (3.6 + Math.random() * 3),
        size: 5 + Math.random() * 6.5,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        gravity: 0.12 + Math.random() * 0.06,
        drag: 0.985,
        opacity: 1,
        shape: Math.random() > 0.3 ? "rect" : "circle",
      });
    }

    if (!confettiRaf) {
      const step = () => {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiPieces = confettiPieces.filter(
          (p) => p.opacity > 0.02 && p.y < confettiCanvas.height + 30
        );

        for (const p of confettiPieces) {
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.rotSpeed;
          if (p.y > confettiCanvas.height * 0.72) p.opacity -= 0.018;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;
          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size * 0.6, -p.size * 0.32, p.size * 1.2, p.size * 0.64);
          }
          ctx.restore();
        }

        if (confettiPieces.length > 0) {
          confettiRaf = requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
          confettiRaf = null;
        }
      };
      confettiRaf = requestAnimationFrame(step);
    }
  }

  /* =================================================================
     2. SECRET PASSWORD LOCK SCREEN
     ================================================================= */
  const lockCfg = cfg.lockScreen || {};
  const lockScreen = document.getElementById("lock-screen");
  const lockForm = document.getElementById("lock-form");
  const lockInput = document.getElementById("lock-input");
  const lockInputWrap = document.getElementById("lock-input-wrap");
  const lockEyeBtn = document.getElementById("lock-eye-btn");
  const lockError = document.getElementById("lock-error");
  const lockHintArea = document.getElementById("lock-hint-area");
  const lockHintBtn = document.getElementById("lock-hint-btn");
  const lockHintText = document.getElementById("lock-hint-text");
  const navLockBtn = document.getElementById("nav-lock-btn");
  const UNLOCK_STORAGE_KEY = "jan2-scrapbook-unlocked";

  function showLockScreen() {
    if (!lockScreen) return;
    document.body.classList.add("is-locked");
    lockScreen.classList.remove("hidden", "is-unlocking");
    if (lockInput) {
      lockInput.value = "";
      setTimeout(() => lockInput.focus(), 60);
    }
    lockError?.classList.add("hidden");
  }

  function unlockScrapbook(withCelebration = true) {
    if (lockCfg.rememberSession) {
      try {
        sessionStorage.setItem(UNLOCK_STORAGE_KEY, "true");
      } catch (_) {}
    }
    document.body.classList.remove("is-locked");
    lockScreen?.classList.add("is-unlocking");
    setTimeout(() => {
      lockScreen?.classList.add("hidden");
      lockScreen?.classList.remove("is-unlocking");
    }, 450);

    if (withCelebration) {
      launchConfetti(95, 0.28);
    }
  }

  let isInitiallyLocked = false;
  if (lockCfg.enabled && lockScreen && typeof lockCfg.password === "string" && lockCfg.password.length > 0) {
    setText("lock-stamp", lockCfg.stamp || "PRIVATE · JAN 02");
    setText("lock-title", lockCfg.title || "A Little Secret Scrapbook");
    setText("lock-subtitle", lockCfg.subtitle || "Enter our secret password to open your birthday surprise.");
    setText("lock-submit-label", lockCfg.buttonText || "Unlock Scrapbook");
    if (lockInput && lockCfg.placeholder) lockInput.placeholder = lockCfg.placeholder;

    if (lockCfg.hint) {
      setText("lock-hint-text", lockCfg.hint);
    } else {
      lockHintArea?.classList.add("hidden");
    }

    navLockBtn?.classList.remove("hidden");

    let alreadyUnlocked = false;
    if (lockCfg.rememberSession) {
      try {
        alreadyUnlocked = sessionStorage.getItem(UNLOCK_STORAGE_KEY) === "true";
      } catch (_) {}
    }

    if (!alreadyUnlocked) {
      isInitiallyLocked = true;
      showLockScreen();
    }

    lockEyeBtn?.addEventListener("click", () => {
      if (!lockInput) return;
      const showing = lockInput.type === "text";
      lockInput.type = showing ? "password" : "text";
      lockEyeBtn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      lockInput.focus();
    });

    lockHintBtn?.addEventListener("click", () => {
      if (!lockHintText) return;
      const hidden = lockHintText.classList.toggle("hidden");
      if (lockHintBtn) lockHintBtn.textContent = hidden ? "Need a hint?" : "Hide hint";
    });

    navLockBtn?.addEventListener("click", () => {
      try {
        sessionStorage.removeItem(UNLOCK_STORAGE_KEY);
      } catch (_) {}
      window.scrollTo({ top: 0, behavior: "smooth" });
      showLockScreen();
    });

    lockForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!lockInput) return;

      const entered = lockInput.value.trim();
      const expected = lockCfg.password.trim();
      const isMatch = lockCfg.caseSensitive
        ? entered === expected
        : entered.toLowerCase() === expected.toLowerCase();

      if (isMatch) {
        lockError?.classList.add("hidden");
        unlockScrapbook(true);
      } else {
        if (lockError) {
          lockError.textContent =
            lockCfg.errorMessage || "Oops, not quite! Try peeking at the hint below ♡";
          lockError.classList.remove("hidden");
        }
        if (lockInputWrap) {
          lockInputWrap.classList.remove("is-shake");
          void lockInputWrap.offsetWidth;
          lockInputWrap.classList.add("is-shake");
        }
        lockInput.select();
      }
    });
  }

  /* =================================================================
     3. HERO — CELEBRATION COVER & INTERACTIVE CANDLE
     ================================================================= */
  document.title = `Happy Birthday, ${cfg.herName || "My Love"} — A Scrapbook of Us`;
  setText("nav-monogram", cfg.monogram || "J2");
  setText("stamp-top", cfg.stampTop || "JAN 02");
  setText("stamp-bottom", cfg.stampBottom || "BIRTHDAY EDITION");
  setText("hero-eyebrow", cfg.heroEyebrow);
  setText("hero-name", `${cfg.herName || "My Love"}!`);
  setText("hero-subtitle", cfg.birthdaySubtitle);
  setText("hero-sticky-note", cfg.heroStickyNote || "Jan 2nd · My favorite day ♡");
  setText("wish-text", cfg.birthdayWishPrompt || "Tap the candle flame to make a wish");

  setText("story-eyebrow", cfg.storySection?.eyebrow);
  setText("story-title", cfg.storySection?.title);
  setText("story-subtitle", cfg.storySection?.subtitle);

  setText("reasons-eyebrow", cfg.reasonsSection?.eyebrow);
  setText("reasons-title", cfg.reasonsSection?.title);
  setText("reasons-subtitle", cfg.reasonsSection?.subtitle);

  setText("gallery-eyebrow", cfg.gallerySection?.eyebrow);
  setText("gallery-title", cfg.gallerySection?.title);
  setText("gallery-subtitle", cfg.gallerySection?.subtitle);

  setText("letter-eyebrow", cfg.letterSection?.eyebrow);
  setText("letter-title", cfg.letterSection?.title);
  setText("letter-subtitle", cfg.letterSection?.subtitle);

  setText("footer-hand", `Happy Birthday, ${cfg.herName}`);
  setText("footer-note", cfg.footerNote);

  // Subtle opening confetti burst when visiting unlocked
  if (!isInitiallyLocked) {
    setTimeout(() => launchConfetti(80, 0.25), 350);
  }

  // Hero stacked Polaroids
  const heroVisual = document.getElementById("hero-polaroids");
  if (heroVisual && Array.isArray(cfg.heroPolaroids)) {
    cfg.heroPolaroids.slice(0, 2).forEach((photo, idx) => {
      const card = document.createElement("figure");
      card.className = "hero-polaroid";
      card.style.margin = "0";

      const tape = document.createElement("div");
      tape.className = `washi-tape washi-tape--${idx === 0 ? "blush" : "sage"}`;
      tape.setAttribute("aria-hidden", "true");

      const frame = createPhotoFrame(photo, { eager: true });

      const caption = document.createElement("figcaption");
      const capText = document.createElement("p");
      capText.className = "polaroid-caption";
      capText.textContent = photo.caption || "";
      const dateSpan = document.createElement("span");
      dateSpan.className = "polaroid-date";
      dateSpan.textContent = photo.date || "";
      caption.append(capText, dateSpan);

      card.append(tape, frame, caption);
      heroVisual.appendChild(card);
    });
  }

  // Interactive birthday candle & confetti button
  const candleBtn = document.getElementById("candle-btn");
  const cakeWrap = document.getElementById("cake-wrap");
  const wishText = document.getElementById("wish-text");
  const relightBtn = document.getElementById("relight-btn");
  const confettiBtn = document.getElementById("confetti-btn");

  candleBtn?.addEventListener("click", () => {
    if (!cakeWrap || cakeWrap.classList.contains("is-blown")) return;
    cakeWrap.classList.add("is-blown");
    if (wishText) wishText.textContent = cfg.birthdayWishDone || "Wish sent into the stars ✨";
    relightBtn?.classList.remove("hidden");
    launchConfetti(85, 0.38);
  });

  relightBtn?.addEventListener("click", () => {
    cakeWrap?.classList.remove("is-blown");
    if (wishText) wishText.textContent = cfg.birthdayWishPrompt || "Tap the candle flame to make a wish";
    relightBtn?.classList.add("hidden");
    launchConfetti(50, 0.35);
  });

  confettiBtn?.addEventListener("click", () => {
    launchConfetti(90, 0.35);
  });

  /* =================================================================
     4. TIMELINE RENDERER
     ================================================================= */
  const timelineEl = document.getElementById("timeline");
  if (timelineEl && Array.isArray(cfg.timeline)) {
    cfg.timeline.forEach((item, index) => {
      const row = document.createElement("article");
      row.className = `timeline-item reveal${index % 2 === 1 ? " timeline-item--alt" : ""}`;

      const dot = document.createElement("span");
      dot.className = "timeline-dot";
      dot.setAttribute("aria-hidden", "true");

      const card = document.createElement("div");
      card.className = "timeline-card";
      const tape = document.createElement("div");
      tape.className = `washi-tape washi-tape--${item.tape || TAPE_STYLES[index % TAPE_STYLES.length]}`;
      tape.setAttribute("aria-hidden", "true");

      const dateEl = document.createElement("span");
      dateEl.className = "type-stamp";
      dateEl.textContent = item.date || "";

      const titleEl = document.createElement("h3");
      titleEl.textContent = item.title || "";

      const locEl = document.createElement("p");
      locEl.className = "timeline-location";
      locEl.textContent = item.location || "";

      const descEl = document.createElement("p");
      descEl.textContent = item.description || "";

      card.append(tape, dateEl, titleEl);
      if (item.location) card.appendChild(locEl);
      card.appendChild(descEl);

      const polaroid = document.createElement("figure");
      polaroid.className = "timeline-photo";
      polaroid.style.margin = "0";
      const frame = createPhotoFrame(item, { wide: true });
      const cap = document.createElement("figcaption");
      cap.className = "polaroid-caption";
      cap.textContent = item.caption || item.title || "";
      polaroid.append(frame, cap);

      row.append(dot, card, polaroid);
      timelineEl.appendChild(row);
    });
  }

  /* =================================================================
     5. "REASONS I ADORE YOU" 3D FLIP CARDS
     ================================================================= */
  const reasonsGrid = document.getElementById("reasons-grid");
  if (reasonsGrid && Array.isArray(cfg.reasons)) {
    cfg.reasons.forEach((reason) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reason-card reveal";
      btn.setAttribute("aria-label", `Flip card: ${reason.title}`);

      const inner = document.createElement("div");
      inner.className = "reason-inner";

      // Front face
      const front = document.createElement("div");
      front.className = `reason-face reason-front reason-front--${reason.tone || "blush"}`;

      const num = document.createElement("span");
      num.className = "reason-num";
      num.textContent = reason.number || "";

      const icon = document.createElement("span");
      icon.className = "reason-icon";
      icon.innerHTML = MOTIF_SVGS[reason.motif] || MOTIF_SVGS.hearts;

      const fTitle = document.createElement("h3");
      fTitle.className = "reason-front-title";
      fTitle.textContent = reason.title || "";

      const tap = document.createElement("span");
      tap.className = "reason-tap-hint";
      tap.textContent = "Tap to flip ♡";

      front.append(num, icon, fTitle, tap);

      // Back face
      const back = document.createElement("div");
      back.className = "reason-face reason-back";

      const bTitle = document.createElement("h4");
      bTitle.className = "reason-back-title";
      bTitle.textContent = reason.title || "";

      const bText = document.createElement("p");
      bText.className = "reason-back-text";
      bText.textContent = reason.text || "";

      back.append(bTitle, bText);

      inner.append(front, back);
      btn.appendChild(inner);

      btn.addEventListener("click", () => {
        btn.classList.toggle("is-flipped");
      });

      reasonsGrid.appendChild(btn);
    });
  }

  /* =================================================================
     6. POLAROID GALLERY + FILTERS + LIGHTBOX
     ================================================================= */
  const allMemories = Array.isArray(cfg.memories) ? cfg.memories : [];
  const filterTabsEl = document.getElementById("filter-tabs");
  const gridEl = document.getElementById("polaroid-grid");

  let activeCategory = "All";
  let filteredMemories = [...allMemories];
  let currentLightboxIndex = 0;

  const categories = ["All", ...new Set(allMemories.map((m) => m.category).filter(Boolean))];

  function renderFilterTabs() {
    if (!filterTabsEl) return;
    filterTabsEl.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-tab${cat === activeCategory ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        filteredMemories =
          cat === "All" ? [...allMemories] : allMemories.filter((m) => m.category === cat);
        renderFilterTabs();
        renderGallery();
      });
      filterTabsEl.appendChild(btn);
    });
  }

  function renderGallery() {
    if (!gridEl) return;
    gridEl.innerHTML = "";
    filteredMemories.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "polaroid-card";
      btn.style.setProperty("--tilt", `${POLAROID_TILTS[idx % POLAROID_TILTS.length]}deg`);
      btn.setAttribute("aria-label", `Open memory: ${item.caption || "Photo"}`);

      const tape = document.createElement("div");
      tape.className = `washi-tape washi-tape--${TAPE_STYLES[idx % TAPE_STYLES.length]}`;
      tape.setAttribute("aria-hidden", "true");

      const frame = createPhotoFrame(item);

      const cap = document.createElement("p");
      cap.className = "polaroid-caption";
      cap.textContent = item.caption || "";

      const date = document.createElement("span");
      date.className = "polaroid-date";
      date.textContent = [item.date, item.category].filter(Boolean).join(" · ");

      btn.append(tape, frame, cap, date);
      btn.addEventListener("click", () => openLightbox(idx));
      gridEl.appendChild(btn);
    });
  }

  renderFilterTabs();
  renderGallery();

  const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

  // Lightbox controls
  const lightbox = document.getElementById("lightbox");
  const lbBackdrop = document.getElementById("lightbox-backdrop");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbMedia = document.getElementById("lb-media");

  function renderLightboxItem() {
    const item = filteredMemories[currentLightboxIndex];
    if (!item || !lbMedia) return;

    lbMedia.innerHTML = "";
    const frame = createPhotoFrame(item, { wide: true, eager: true });
    frame.style.height = "100%";
    lbMedia.appendChild(frame);

    setText("lb-date", item.date || "");
    setText("lb-location", item.location || "");
    setText("lb-caption", item.caption || "");
    setText("lb-story", item.story || "");
    setText(
      "lb-counter",
      `${pad2(currentLightboxIndex + 1)} / ${pad2(filteredMemories.length)}`
    );
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    renderLightboxItem();
    lightbox?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    lbClose?.focus();
  }

  function closeLightbox() {
    lightbox?.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (filteredMemories.length === 0) return;
    currentLightboxIndex =
      (currentLightboxIndex + delta + filteredMemories.length) % filteredMemories.length;
    renderLightboxItem();
  }

  lbClose?.addEventListener("click", closeLightbox);
  lbBackdrop?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => stepLightbox(-1));
  lbNext?.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  let touchStartX = null;
  lightbox?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  lightbox?.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    touchStartX = null;
  }, { passive: true });

  /* =================================================================
     7. INTERACTIVE WAX-SEAL LOVE LETTER ENVELOPE
     ================================================================= */
  const letter = cfg.loveLetter || {};
  setText("envelope-to-name", letter.toLabel || cfg.herName || "My Love");
  setText("letter-date", letter.date || cfg.birthdayDisplayDate || "January 2, 2027");
  setText("letter-salutation", letter.salutation || `Dear ${cfg.herName || "my love"},`);
  setText("letter-closing", letter.closing || "With all my love,");
  setText("letter-signature", letter.signature || cfg.yourName || "Me");

  const psEl = document.getElementById("letter-ps");
  if (psEl) {
    psEl.textContent = letter.postscript || "";
    psEl.classList.toggle("hidden", !letter.postscript);
  }

  const letterBodyEl = document.getElementById("letter-body");
  if (letterBodyEl && Array.isArray(letter.paragraphs)) {
    letterBodyEl.innerHTML = "";
    letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBodyEl.appendChild(p);
    });
  }

  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const envelope = document.getElementById("envelope");
  const waxSeal = document.getElementById("wax-seal");
  const envelopeHint = document.getElementById("envelope-hint");
  const letterPaper = document.getElementById("letter-paper");
  const refoldBtn = document.getElementById("refold-btn");

  let hasOpenedLetterOnce = false;

  waxSeal?.addEventListener("click", () => {
    if (!envelope || envelope.classList.contains("is-opening")) return;
    envelope.classList.add("is-opening");
    if (envelopeHint) envelopeHint.textContent = "Opening your letter...";

    setTimeout(() => {
      envelopeWrapper?.classList.add("hidden");
      letterPaper?.classList.remove("hidden");
      if (!hasOpenedLetterOnce) {
        hasOpenedLetterOnce = true;
        launchConfetti(75, 0.5);
      }
      letterPaper?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 820);
  });

  refoldBtn?.addEventListener("click", () => {
    letterPaper?.classList.add("hidden");
    envelope?.classList.remove("is-opening");
    if (envelopeHint) envelopeHint.textContent = "Click the wax seal to open again";
    envelopeWrapper?.classList.remove("hidden");
  });

  /* =================================================================
     8. SCROLL REVEAL OBSERVER
     ================================================================= */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }
})();
