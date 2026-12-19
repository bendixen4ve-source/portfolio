// =========================================================
// MARCUS BENDIXEN – PORTFOLIO (vanilla JavaScript)
// =========================================================

document.documentElement.classList.remove("no-js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


// --- 1. Billede: brug pladsholder, indtil img/marcus.jpg findes ---
document.querySelectorAll("[data-photo]").forEach((img) => {
  const usePlaceholder = () => { img.src = "img/marcus-placeholder.svg"; };
  img.addEventListener("error", usePlaceholder, { once: true });
  if (img.complete && img.naturalWidth === 0) usePlaceholder();
});


// --- 2. Logoer: vis en tom boks, hvis logo-filen mangler ---
document.querySelectorAll("[data-fallback]").forEach((img) => {
  const showEmptyBox = () => {
    img.parentElement.classList.add("logo-box--empty");
    img.remove();
  };
  if (img.complete && img.naturalWidth === 0) showEmptyBox();
  img.addEventListener("error", showEmptyBox);
});


// --- 3. Programmerne og ansigtet: idle-bevægelse + 3D-parallax med musen ---
// Kører kun på forsiden (hvor scenen findes)
const hero = document.querySelector("[data-hero]");

if (hero) {
  // Alt svæver roligt hele tiden (idle), så siden aldrig står stille.
  // Når musen bevæger sig, flytter og vipper elementerne sig efter deres dybde (data-depth).
  const stageEl = document.querySelector("[data-stage]");
  const layers = [...document.querySelectorAll("[data-depth]")];
  const glow = document.querySelector("[data-glow]");

  let targetX = 0, targetY = 0;     // "musens" position fra -1 til 1
  let currentX = 0, currentY = 0;
  let glowX = 0, glowY = 0;
  let lastMouseMove = -Infinity;    // tidspunkt for sidste musebevægelse

  hero.addEventListener("mousemove", (event) => {
    const box = hero.getBoundingClientRect();
    targetX = ((event.clientX - box.left) / box.width) * 2 - 1;
    targetY = ((event.clientY - box.top) / box.height) * 2 - 1;
    lastMouseMove = performance.now();
  });

  function loop(time) {
    // Ingen mus i 2 sekunder: en "usynlig mus" vugger langsomt frem og tilbage
    if (time - lastMouseMove > 2000) {
      targetX = Math.sin(time / 3200) * 0.35;
      targetY = Math.cos(time / 4100) * 0.25;
    }

    // lerp = nærmer sig målet lidt for hvert billede, så bevægelsen bliver blød
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;

    layers.forEach((layer, i) => {
      // Står stille, mens man holder musen over (så info-boksen er nem at læse)
      if (layer.matches(":hover")) return;
      const depth = Number(layer.dataset.depth);
      // Idle: hver ting svæver i sin egen rytme (i giver forskellig fase)
      const floatX = Math.sin(time / 1700 + i * 1.7) * 5 * depth;
      const floatY = Math.cos(time / 2100 + i * 1.3) * 7 * depth;

      layer.style.setProperty("--x", `${currentX * depth * 28 + floatX}px`);
      layer.style.setProperty("--y", `${currentY * depth * 20 + floatY}px`);
      layer.style.setProperty("--ry", `${currentX * depth * 14}deg`);
      layer.style.setProperty("--rx", `${currentY * depth * -14}deg`);
    });

    // Lyset bag ansigtet følger (den rigtige eller usynlige) mus
    const heroBox = hero.getBoundingClientRect();
    const stageBox = stageEl.getBoundingClientRect();
    const centerX = stageBox.left - heroBox.left + stageBox.width / 2;
    const centerY = stageBox.top - heroBox.top + stageBox.height / 2;
    glowX += (centerX + currentX * heroBox.width * 0.3 - glowX) * 0.05;
    glowY += (centerY + currentY * heroBox.height * 0.3 - glowY) * 0.05;
    glow.style.setProperty("--gx", `${glowX}px`);
    glow.style.setProperty("--gy", `${glowY}px`);

    requestAnimationFrame(loop);
  }

  if (reduceMotion) {
    // Ingen bevægelse: placér bare lyset bag ansigtet
    const heroBox = hero.getBoundingClientRect();
    const stageBox = stageEl.getBoundingClientRect();
    glow.style.setProperty("--gx", `${stageBox.left - heroBox.left + stageBox.width / 2}px`);
    glow.style.setProperty("--gy", `${stageBox.top - heroBox.top + stageBox.height / 2}px`);
  } else {
    requestAnimationFrame(loop);
  }
}


// --- 4. Mobilmenu ---
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#main-nav");

menuBtn.addEventListener("click", () => {
  const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!isOpen));
  menuBtn.textContent = isOpen ? "Menu" : "Luk";
  nav.classList.toggle("is-open", !isOpen);
});


// --- 5. Kopiér e-mail ---
const copyBtn = document.querySelector("[data-copy]");
const copyLabel = copyBtn.querySelector("[data-copy-label]");

copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.copy;
  try {
    await navigator.clipboard.writeText(email);
    copyLabel.textContent = "Kopieret ✓";
  } catch {
    copyLabel.textContent = email;
  }
  setTimeout(() => { copyLabel.textContent = email; }, 2000);
});


// --- 6. Live klokkeslæt (dansk tid) ---
const clock = document.querySelector("[data-clock]");

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString("da-DK", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Copenhagen",
  });
}

updateClock();
setInterval(updateClock, 30000);


// --- 7. Fade ind ved scroll ---
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);   // kun én gang
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));


// --- 8. Preview følger musen over case-rækkerne (kun desktop) ---
const previewBox = document.querySelector("[data-preview-box]");

if (previewBox && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
  const previewText = previewBox.querySelector("[data-preview-text]");
  let mouseX = 0, mouseY = 0, boxX = 0, boxY = 0;

  document.querySelectorAll("[data-preview]").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      previewText.textContent = row.dataset.preview;
      previewBox.classList.add("is-active");
    });
    row.addEventListener("mouseleave", () => previewBox.classList.remove("is-active"));
  });

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function followMouse() {
    boxX += (mouseX - boxX) * 0.15;   // blød bevægelse (lerp)
    boxY += (mouseY - boxY) * 0.15;
    previewBox.style.transform = `translate(${boxX + 24}px, ${boxY - 90}px)`;
    requestAnimationFrame(followMouse);
  }

  followMouse();
}

/* 9. Til toppen-knap: vises når man har rullet ned */
const toTop = document.querySelector('[data-to-top]');
if (toTop) {
  const toggleToTop = () => {
    toTop.classList.toggle('is-visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', toggleToTop, { passive: true });
  toggleToTop();

  toTop.addEventListener('click', (event) => {
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}


// --- 10. Galleri: filter efter kategori ---
const gallery = document.querySelector("[data-gallery]");

if (gallery) {
  const items = [...gallery.querySelectorAll(".gallery-item")];
  const chips = [...document.querySelectorAll("[data-filter]")];
  const status = document.querySelector("[data-gallery-status]");

  // Vis antal værker i hver kategori på knapperne
  document.querySelectorAll("[data-count]").forEach((el) => {
    const cat = el.dataset.count;
    el.textContent = cat === "alle" ? items.length : items.filter((i) => i.dataset.category === cat).length;
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;

      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active);
      });

      let shown = 0;
      items.forEach((item) => {
        const match = filter === "alle" || item.dataset.category === filter;
        item.hidden = !match;
        if (match) shown++;
      });

      // Skærmlæsere får besked om, hvor mange værker der vises
      status.textContent = `Viser ${shown} værker`;
    });
  });
}


// --- 11. Galleri: lightbox (stort billede i et <dialog>) ---
const lightbox = document.querySelector("[data-lightbox-dialog]");

if (lightbox) {
  const media = lightbox.querySelector("[data-lightbox-media]");
  const label = lightbox.querySelector("[data-lightbox-label]");
  const title = lightbox.querySelector("[data-lightbox-title]");
  const cat = lightbox.querySelector("[data-lightbox-cat]");
  const img = lightbox.querySelector("[data-lightbox-img]");
  const video = lightbox.querySelector("[data-lightbox-video]");

  // Stop videoen, når lightboxen lukkes
  lightbox.addEventListener("close", () => video.pause());

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      // Video, rigtigt billede eller pladsholder
      video.hidden = true;
      video.pause();
      if (btn.dataset.video) {
        video.src = btn.dataset.video;
        video.hidden = false;
        img.hidden = true;
        media.hidden = true;
        video.play();
      } else if (btn.dataset.src) {
        img.src = btn.dataset.src;
        img.alt = btn.dataset.title;
        img.hidden = false;
        media.hidden = true;
      } else {
        img.hidden = true;
        media.hidden = false;
        media.className = `placeholder lightbox__media ratio-${btn.dataset.ratio}`;
        label.textContent = btn.dataset.title;
      }
      title.textContent = btn.dataset.title;
      cat.textContent = btn.dataset.cat;
      lightbox.showModal();   // Esc lukker automatisk
    });
  });

  lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());

  // Klik på den mørke baggrund lukker også
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}


// --- 12. Videoer: respektér "reduceret bevægelse" ---
// Autoplay-videoer stoppes og får kontroller, så brugeren selv kan starte dem.
if (reduceMotion) {
  document.querySelectorAll("video[autoplay]").forEach((v) => {
    v.removeAttribute("autoplay");
    v.pause();
    v.controls = true;
  });
}


// --- 13. Cases: klik på et procesbillede for at se det stort ---
const zoomDialog = document.querySelector("[data-zoom-dialog]");

if (zoomDialog) {
  const zoomImg = zoomDialog.querySelector("[data-zoom-img]");

  const openZoom = (img) => {
    zoomImg.src = img.src;
    zoomImg.alt = img.alt;
    zoomDialog.showModal();
  };

  document.querySelectorAll("[data-zoom]").forEach((img) => {
    img.addEventListener("click", () => openZoom(img));
    // Tastatur: Enter eller mellemrum åbner også
    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openZoom(img);
      }
    });
  });

  zoomDialog.querySelector("[data-zoom-close]").addEventListener("click", () => zoomDialog.close());
  zoomDialog.addEventListener("click", (event) => {
    if (event.target === zoomDialog) zoomDialog.close();
  });
}
