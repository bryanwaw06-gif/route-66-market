(() => {
  "use strict";

  if (typeof SPIRITS_DATA === "undefined") return;

  const byId = (id) => SPIRITS_DATA.find((b) => b.id === id);

  /* ---------- Card rendering ---------- */
  const cardHTML = (bottle) => `
    <button class="bottle-card" type="button" data-bottle-id="${bottle.id}" aria-haspopup="dialog">
      <span class="bottle-card-media">
        <span class="bottle-card-tag">${bottle.tag}</span>
        <span class="bottle-card-expand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        </span>
        <img src="${bottle.image}" alt="${bottle.alt}" loading="lazy" width="600" height="750" />
      </span>
      <span class="bottle-card-body">
        <span class="bottle-card-category">${bottle.category} &middot; ${bottle.region}</span>
        <h3>${bottle.name}</h3>
        <span class="bottle-card-brand">${bottle.brand}</span>
      </span>
    </button>
  `;

  const renderGrid = (selector, bottles) => {
    const el = document.querySelector(selector);
    if (!el) return;
    el.innerHTML = bottles.map(cardHTML).join("");
  };

  const featured = SPIRITS_DATA.filter((b) => b.featured);
  const bourbon = SPIRITS_DATA.filter((b) => !b.featured && b.category === "Bourbon");
  const tequila = SPIRITS_DATA.filter((b) => !b.featured && b.category === "Tequila");
  const cognac = SPIRITS_DATA.filter((b) => !b.featured && b.category === "Cognac");

  renderGrid("#behindCounterGrid", featured);
  renderGrid("#bourbonGrid", bourbon);
  renderGrid("#tequilaGrid", tequila);
  renderGrid("#cognacGrid", cognac);

  /* ---------- Homepage teaser (links to the full page, no modal here) ---------- */
  const teaserGrid = document.querySelector("#teaserGrid");
  if (teaserGrid) {
    const teaserIds = ["blantons-original-single-barrel", "don-julio-1942", "hennessy-xo"];
    const teaserBottles = teaserIds.map(byId).filter(Boolean);
    teaserGrid.innerHTML = teaserBottles
      .map(
        (b) => `
      <a class="bottle-card" href="premium-spirits.html#${b.id}">
        <span class="bottle-card-media">
          <span class="bottle-card-tag">${b.tag}</span>
          <span class="bottle-card-expand">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
          </span>
          <img src="${b.image}" alt="${b.alt}" loading="lazy" width="600" height="750" />
        </span>
        <span class="bottle-card-body">
          <span class="bottle-card-category">${b.category} &middot; ${b.region}</span>
          <h3>${b.name}</h3>
          <span class="bottle-card-brand">${b.brand}</span>
        </span>
      </a>
    `
      )
      .join("");
  }

  /* Browse order for prev/next inside the modal = page order (featured first, then categories) */
  const browseOrder = [...featured, ...bourbon, ...tequila, ...cognac];

  /* ---------- Modal ---------- */
  const modal = document.getElementById("bottleModal");
  if (!modal) return;

  const modalImg = document.getElementById("bottleModalImg");
  const modalTags = document.getElementById("bottleModalTags");
  const modalTitle = document.getElementById("bottleModalTitle");
  const modalBrand = document.getElementById("bottleModalBrand");
  const modalHistory = document.getElementById("bottleModalHistory");
  const modalClose = document.getElementById("bottleModalClose");
  const modalPrev = document.getElementById("bottleModalPrev");
  const modalNext = document.getElementById("bottleModalNext");

  let currentIdx = 0;

  const openModal = (bottleId, updateHash = true) => {
    const idx = browseOrder.findIndex((b) => b.id === bottleId);
    if (idx === -1) return;
    currentIdx = idx;
    const b = browseOrder[idx];

    modalImg.src = b.image;
    modalImg.alt = b.alt;
    modalTags.innerHTML = `<span>${b.category}</span><span>${b.tag}</span><span>${b.region}</span>`;
    modalTitle.textContent = b.name;
    modalBrand.textContent = b.brand;
    modalHistory.innerHTML = b.history.map((p) => `<p>${p}</p>`).join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (updateHash) {
      history.replaceState(null, "", `#${b.id}`);
    }
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
  };

  const stepModal = (delta) => {
    const next = (currentIdx + delta + browseOrder.length) % browseOrder.length;
    openModal(browseOrder[next].id);
  };

  document.querySelectorAll(".bottle-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.bottleId));
  });

  modalClose.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", () => stepModal(-1));
  modalNext.addEventListener("click", () => stepModal(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  /* Deep link support: premium-spirits.html#blantons-original-single-barrel */
  const hashId = location.hash.replace("#", "");
  if (hashId && byId(hashId)) {
    openModal(hashId, false);
  }

  /* ---------- Category quick-nav active state ---------- */
  const navLinks = Array.from(document.querySelectorAll(".category-nav a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (navLinks.length && sections.length && "IntersectionObserver" in window) {
    const setActive = (id) => {
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
      });
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => sectionObserver.observe(s));
  }
})();
