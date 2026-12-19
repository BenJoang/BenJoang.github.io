(function () {
  const root = document.documentElement;

  // 1. Theme toggle (Deep Charcoal Dark default + Warm Archival Paper Light mode)
  const themeBtn = document.getElementById("theme-toggle");
  const themeText = document.getElementById("theme-text");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeText) {
      themeText.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  const savedTheme = localStorage.getItem("benjoang-theme-v3");
  setTheme(savedTheme || "dark");

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("benjoang-theme-v3", next);
  });

  // 2. Hero Avatar 3D Tilt + Witty Click Easter-Egg
  const avatarCard = document.getElementById("avatar-card");
  const comicPop = document.getElementById("comic-pop");
  const portraitNote = document.getElementById("portrait-note");
  const quips = [
    "💢 别戳了，在调模型呢",
    "🗿 十种石像，多种搭配（v1.0.0）",
    "⚡ Blackwell 显卡 NVFP4 破千 tok/s",
    "🌊 EoMT × WAFT 光流来流识别中…",
    "💬 小幽幽子 QQ 群聊持久在线"
  ];
  let quipIdx = 0;
  let popTimer = null;

  if (avatarCard) {
    avatarCard.addEventListener("pointermove", (e) => {
      const r = avatarCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      avatarCard.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg) translateY(-3px)`;
    });

    avatarCard.addEventListener("pointerleave", () => {
      avatarCard.style.transform = "";
    });

    avatarCard.addEventListener("click", () => {
      avatarCard.classList.remove("is-boop");
      void avatarCard.offsetWidth;
      avatarCard.classList.add("is-boop");

      if (comicPop) {
        comicPop.classList.add("show");
        clearTimeout(popTimer);
        popTimer = setTimeout(() => comicPop.classList.remove("show"), 1100);
      }
      if (portraitNote) {
        portraitNote.textContent = quips[quipIdx % quips.length];
        quipIdx += 1;
      }
    });
  }

  // 3. Multi-Gallery Controller (Mota 3 frames + Water 4 frames) & Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  let activeItems = [];
  let activeIndex = 0;

  function renderLightbox() {
    if (!activeItems.length || !lbImg) return;
    const item = activeItems[activeIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    if (lbCaption) {
      lbCaption.textContent = `${activeIndex + 1} / ${activeItems.length} · ${item.caption}`;
    }
  }

  function openLightbox(items, idx) {
    if (!lightbox || !items.length) return;
    activeItems = items;
    activeIndex = idx;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  lbPrev?.addEventListener("click", () => {
    if (!activeItems.length) return;
    activeIndex = (activeIndex - 1 + activeItems.length) % activeItems.length;
    renderLightbox();
  });

  lbNext?.addEventListener("click", () => {
    if (!activeItems.length) return;
    activeIndex = (activeIndex + 1) % activeItems.length;
    renderLightbox();
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-lb]")) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbPrev?.click();
    if (e.key === "ArrowRight") lbNext?.click();
  });

  document.querySelectorAll("[data-gallery]").forEach((box) => {
    const mainImg = box.querySelector(".gallery-main");
    const captionEl = box.querySelector(".gallery-caption");
    const buttons = Array.from(box.querySelectorAll("[data-src]"));
    const stage = box.querySelector(".gallery-stage");
    const zoomBtn = box.querySelector(".zoom-fab");

    const items = buttons.map((btn) => ({
      src: btn.dataset.src,
      caption: btn.dataset.caption || ""
    }));
    let current = 0;

    function select(idx) {
      current = idx;
      buttons.forEach((b, i) => b.classList.toggle("active", i === idx));
      if (mainImg && items[idx]) {
        mainImg.classList.add("is-fading");
        setTimeout(() => {
          mainImg.src = items[idx].src;
          mainImg.alt = items[idx].caption;
          mainImg.classList.remove("is-fading");
        }, 120);
      }
      if (captionEl && items[idx]) {
        captionEl.textContent = items[idx].caption;
      }
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", () => select(idx));
    });

    stage?.addEventListener("click", () => openLightbox(items, current));
    zoomBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(items, current);
    });
  });

  // 4. Basalt Board Switcher (Hardware Coverage vs Contribution Workflow)
  const boardTabs = document.querySelectorAll(".board-tab");
  const paneBench = document.getElementById("pane-bench");
  const panePrs = document.getElementById("pane-prs");

  boardTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.board;
      boardTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (paneBench) paneBench.hidden = target !== "bench";
      if (panePrs) panePrs.hidden = target !== "prs";
    });
  });

  // 5. LLM-Graph Tab Switcher (QQ Persistent vs Architecture)
  const qqTabs = document.querySelectorAll(".qq-tab");
  const qpaneQq = document.getElementById("qpane-qq");
  const qpaneArch = document.getElementById("qpane-arch");

  qqTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.qtab;
      qqTabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (qpaneQq) qpaneQq.hidden = target !== "qq";
      if (qpaneArch) qpaneArch.hidden = target !== "arch";
    });
  });

  // 6. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 7. Copy Email + Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  document.querySelectorAll(".copy-email-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "";
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`已复制邮箱：${email}`);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
