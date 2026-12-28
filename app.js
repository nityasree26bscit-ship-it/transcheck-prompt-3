(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Seed Data
     ------------------------------------------------------------------------ */

  const SERVICES = [
    {
      id: "certified",
      title: "Certified Translation",
      category: "certified",
      tags: ["certified", "legal"],
      badge: "Most Popular",
      badgeStyle: "",
      color: "blue",
      pricePerPage: 24,
      priceLabel: "From $24/page",
      turnaround: "24 hrs",
      description:
        "Official USCIS, embassy, court, and university-accepted translations with a signed Certificate of Accuracy.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`
    },
    {
      id: "standard",
      title: "Business & Standard",
      category: "business",
      tags: ["all"],
      badge: "",
      badgeStyle: "",
      color: "teal",
      pricePerPage: 18,
      priceLabel: "From $0.10/word",
      turnaround: "24–48 hrs",
      description:
        "Clear, natural translations for proposals, memos, emails, slide decks, and reports by native linguists.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`
    },
    {
      id: "legal",
      title: "Legal & Immigration",
      category: "legal",
      tags: ["legal", "certified"],
      badge: "Specialist",
      badgeStyle: "",
      color: "violet",
      pricePerPage: 28,
      priceLabel: "From $28/page",
      turnaround: "24–36 hrs",
      description:
        "Birth & marriage certificates, visas, affidavits, deeds, and contracts handled by legal translation experts.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 15h6"/><path d="M9 11h6"/></svg>`
    },
    {
      id: "technical",
      title: "Technical & Academic",
      category: "technical",
      tags: ["technical"],
      badge: "",
      badgeStyle: "",
      color: "blue",
      pricePerPage: 22,
      priceLabel: "From $0.12/word",
      turnaround: "2–3 days",
      description:
        "Research papers, transcripts, diplomas, engineering specs, and manuals with glossary consistency.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z"/></svg>`
    },
    {
      id: "verify",
      title: "Transcheck Verify",
      category: "certified",
      tags: ["certified", "technical"],
      badge: "QA Audit",
      badgeStyle: "verified",
      color: "teal",
      pricePerPage: 12,
      priceLabel: "From $0.05/word",
      turnaround: "12–24 hrs",
      description:
        "Bilingual proofreading and accuracy verification of existing translations with an official quality report.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="m8.5 11 2 2 3.5-3.5"/></svg>`
    },
    {
      id: "rush",
      title: "Express Rush",
      category: "fast",
      tags: ["fast", "certified"],
      badge: "Fastest",
      badgeStyle: "fast",
      color: "amber",
      pricePerPage: 39,
      priceLabel: "From $39/page",
      turnaround: "4–8 hrs",
      description:
        "Priority queue with a dedicated senior translator and live milestone alerts for urgent deadlines.",
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
    }
  ];

  const DOCUMENTS = [
    {
      id: "TC-4821",
      name: "Employment_Contract_2026.pdf",
      ext: "PDF",
      extClass: "",
      from: "EN",
      to: "DE",
      service: "Legal & Immigration",
      status: "In Progress",
      progress: 80,
      updated: "Today, 1:40 PM"
    },
    {
      id: "TC-4819",
      name: "University_Transcript.pdf",
      ext: "PDF",
      extClass: "",
      from: "FR",
      to: "EN",
      service: "Certified Translation",
      status: "In Review",
      progress: 92,
      updated: "Yesterday"
    },
    {
      id: "TC-4804",
      name: "Birth_Certificate_Scan.jpg",
      ext: "JPG",
      extClass: "img",
      from: "ES",
      to: "EN",
      service: "Certified Translation",
      status: "Completed",
      progress: 100,
      updated: "Dec 26, 2026"
    },
    {
      id: "TC-4798",
      name: "Product_Manual_v3.docx",
      ext: "DOC",
      extClass: "docx",
      from: "EN",
      to: "JA",
      service: "Technical & Academic",
      status: "In Progress",
      progress: 45,
      updated: "Dec 25, 2026"
    },
    {
      id: "TC-4790",
      name: "Board_Summary_Q4.docx",
      ext: "DOC",
      extClass: "docx",
      from: "EN",
      to: "ES",
      service: "Business & Standard",
      status: "Completed",
      progress: 100,
      updated: "Dec 22, 2026"
    },
    {
      id: "TC-4782",
      name: "Marriage_Certificate.pdf",
      ext: "PDF",
      extClass: "",
      from: "AR",
      to: "EN",
      service: "Express Rush",
      status: "Completed",
      progress: 100,
      updated: "Dec 19, 2026"
    }
  ];

  const VALID_CERTS = {
    "TC-CERT-88412": {
      doc: "Birth_Certificate_Scan.jpg (ES → EN)",
      issued: "Dec 26, 2026",
      signer: "Elena Morales, ATA #54820"
    },
    "TC-CERT-87905": {
      doc: "Marriage_Certificate.pdf (AR → EN)",
      issued: "Dec 19, 2026",
      signer: "Tariq Al-Mansoor, ISO Reviewer"
    }
  };

  let activeServiceFilter = "all";
  let activeDocFilter = "all";
  let activeAllDocFilter = "all";

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(message) {
    const container = $("#toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      <span></span>
    `;
    el.querySelector("span").textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function statusClass(status) {
    if (status === "Completed") return "completed";
    if (status === "In Review") return "review";
    return "progress";
  }

  function serviceEta(id) {
    const found = SERVICES.find((s) => s.id === id);
    return found ? found.turnaround : "24 hrs";
  }

  function servicePrice(id) {
    const found = SERVICES.find((s) => s.id === id);
    return found ? found.pricePerPage : 24;
  }

  function langCode(name) {
    const map = {
      English: "EN",
      Spanish: "ES",
      French: "FR",
      German: "DE",
      Arabic: "AR",
      Hindi: "HI",
      Japanese: "JA",
      Mandarin: "ZH"
    };
    return map[name] || name.slice(0, 2).toUpperCase();
  }

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */

  function renderServiceCards(targetId, filter = "all") {
    const grid = $(targetId);
    if (!grid) return;

    const list =
      filter === "all"
        ? SERVICES
        : SERVICES.filter((s) => s.tags.includes(filter));

    grid.innerHTML = list
      .map(
        (s) => `
      <article class="service-card">
        <div class="svc-top">
          <div class="svc-icon ${s.color}" aria-hidden="true">${s.icon}</div>
          ${s.badge ? `<span class="svc-badge ${s.badgeStyle}">${s.badge}</span>` : ""}
        </div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <div class="svc-meta">
          <span>Turnaround: <strong>${s.turnaround}</strong></span>
          <strong>${s.priceLabel}</strong>
        </div>
        <div class="svc-actions">
          <button class="btn btn-primary" type="button" data-start-service="${s.id}">Start Order</button>
          <button class="btn btn-secondary" type="button" data-quote-service="${s.id}">Details</button>
        </div>
      </article>`
      )
      .join("");

    $$("[data-start-service]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openOrderModal(btn.dataset.startService));
    });

    $$("[data-quote-service]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = SERVICES.find((item) => item.id === btn.dataset.quoteService);
        showToast(`${s.title}: ${s.turnaround} turnaround, ${s.priceLabel}.`);
      });
    });
  }

  function renderRecentDocs() {
    const tbody = $("#recent-docs-body");
    const label = $("#docs-showing-label");
    if (!tbody) return;

    const list =
      activeDocFilter === "all"
        ? DOCUMENTS.slice(0, 5)
        : DOCUMENTS.filter((d) => d.status === activeDocFilter);

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:26px;">No documents match this status.</td></tr>`;
    } else {
      tbody.innerHTML = list
        .map(
          (d) => `
        <tr>
          <td>
            <div class="doc-cell">
              <span class="doc-file-badge ${d.extClass}">${d.ext}</span>
              <div>
                <span class="doc-title">${d.name}</span>
                <span class="doc-id">${d.id} · ${d.updated}</span>
              </div>
            </div>
          </td>
          <td><span class="lang-chip">${d.from} → ${d.to}</span></td>
          <td>${d.service}</td>
          <td>
            <span class="status-badge ${statusClass(d.status)}">${d.status}</span>
            ${
              d.status !== "Completed"
                ? `<div class="mini-progress" title="${d.progress}% complete"><span style="width:${d.progress}%"></span></div>`
                : ""
            }
          </td>
          <td class="align-right">
            <button class="table-action-btn" type="button" data-doc-action="${d.status === "Completed" ? "download" : "track"}" data-doc-id="${d.id}">
              ${d.status === "Completed" ? "Download" : "Track"}
            </button>
          </td>
        </tr>`
        )
        .join("");
    }

    label.textContent = `Showing ${list.length} ${list.length === 1 ? "document" : "documents"}`;
    bindDocActionButtons(tbody);
  }

  function renderAllDocs() {
    const tbody = $("#all-docs-body");
    const countLabel = $("#all-docs-count");
    if (!tbody) return;

    const list =
      activeAllDocFilter === "all"
        ? DOCUMENTS
        : DOCUMENTS.filter((d) => d.status === activeAllDocFilter);

    tbody.innerHTML = list
      .map(
        (d) => `
      <tr>
        <td><code>${d.id}</code></td>
        <td>
          <div class="doc-cell">
            <span class="doc-file-badge ${d.extClass}">${d.ext}</span>
            <span class="doc-title">${d.name}</span>
          </div>
        </td>
        <td><span class="lang-chip">${d.from} → ${d.to}</span></td>
        <td>${d.service}</td>
        <td>${d.updated}</td>
        <td><span class="status-badge ${statusClass(d.status)}">${d.status}</span></td>
        <td class="align-right">
          <button class="table-action-btn" type="button" data-doc-action="${d.status === "Completed" ? "download" : "track"}" data-doc-id="${d.id}">
            ${d.status === "Completed" ? "Download" : "Track"}
          </button>
        </td>
      </tr>`
      )
      .join("");

    countLabel.textContent = `${list.length} ${list.length === 1 ? "document" : "documents"}`;
    bindDocActionButtons(tbody);
  }

  function bindDocActionButtons(scope) {
    $$("[data-doc-action]", scope).forEach((btn) => {
      btn.addEventListener("click", () => {
        const doc = DOCUMENTS.find((d) => d.id === btn.dataset.docId);
        if (!doc) return;
        if (btn.dataset.docAction === "download") {
          showToast(`Downloading certified copy of ${doc.name}...`);
        } else {
          openTrackModal(doc.id);
        }
      });
    });
  }

  function updateKPIs() {
    const active = DOCUMENTS.filter((d) => d.status !== "Completed").length;
    const completed = DOCUMENTS.filter((d) => d.status === "Completed").length + 21;
    $("#kpi-active").textContent = String(active);
    $("#kpi-completed").textContent = String(completed);
    $("#nav-doc-count").textContent = String(DOCUMENTS.length);
  }

  /* ------------------------------------------------------------------------
     Navigation & Views
     ------------------------------------------------------------------------ */

  function navigate(viewName) {
    $$(".page-view").forEach((v) => v.classList.remove("active"));
    const target = $(`#view-${viewName}`);
    if (target) target.classList.add("active");

    $$(".nav-item").forEach((btn) => {
      const isCurrent = btn.dataset.nav === viewName;
      btn.classList.toggle("active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSidebar() {
    $("#sidebar").classList.add("open");
    $("#sidebar-backdrop").classList.remove("hidden");
    $("#menu-toggle").setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebar-backdrop").classList.add("hidden");
    $("#menu-toggle").setAttribute("aria-expanded", "false");
  }

  /* ------------------------------------------------------------------------
     Global Live Search
     ------------------------------------------------------------------------ */

  function performSearch(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    const dropdown = $("#search-results");
    const clearBtn = $("#search-clear");
    const input = $("#global-search");

    clearBtn.classList.toggle("hidden", query.length === 0);

    if (!query) {
      dropdown.classList.add("hidden");
      input.setAttribute("aria-expanded", "false");
      return;
    }

    const matchedServices = SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.turnaround.toLowerCase().includes(query)
    );

    const matchedDocs = DOCUMENTS.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.id.toLowerCase().includes(query) ||
        d.service.toLowerCase().includes(query) ||
        `${d.from} ${d.to}`.toLowerCase().includes(query)
    );

    const quickItems = [
      { title: "Upload New Document", sub: "Submit a file for translation", action: () => openOrderModal("certified") },
      { title: "Track Order Status", sub: "Check progress by order ID", action: () => openTrackModal("") },
      { title: "Verify Certificate", sub: "Validate a Transcheck certificate ID", action: () => navigate("verify") },
      { title: "Billing & Pricing", sub: "Compare standard, certified, and rush rates", action: () => navigate("billing") }
    ].filter(
      (q) =>
        q.title.toLowerCase().includes(query) ||
        q.sub.toLowerCase().includes(query)
    );

    if (!matchedServices.length && !matchedDocs.length && !quickItems.length) {
      dropdown.innerHTML = `<div class="sr-empty">No results found for "<strong></strong>". Try "certified", "TC-4821", or "Spanish".</div>`;
      dropdown.querySelector("strong").textContent = rawQuery.trim();
    } else {
      let html = "";
      if (matchedServices.length) {
        html += `<div class="sr-group-label">Translation Services</div>`;
        html += matchedServices
          .map(
            (s) => `
          <button class="sr-item" type="button" data-sr-service="${s.id}">
            <span>
              <span class="sr-item-title">${s.title}</span>
              <span class="sr-item-sub">${s.turnaround} · ${s.priceLabel}</span>
            </span>
            <span class="lang-chip">Order</span>
          </button>`
          )
          .join("");
      }
      if (matchedDocs.length) {
        html += `<div class="sr-group-label">Documents</div>`;
        html += matchedDocs
          .map(
            (d) => `
          <button class="sr-item" type="button" data-sr-doc="${d.id}">
            <span>
              <span class="sr-item-title">${d.name}</span>
              <span class="sr-item-sub">${d.id} · ${d.from} → ${d.to}</span>
            </span>
            <span class="status-badge ${statusClass(d.status)}">${d.status}</span>
          </button>`
          )
          .join("");
      }
      if (quickItems.length) {
        html += `<div class="sr-group-label">Quick Options</div>`;
        html += quickItems
          .map(
            (q, i) => `
          <button class="sr-item" type="button" data-sr-quick="${i}">
            <span>
              <span class="sr-item-title">${q.title}</span>
              <span class="sr-item-sub">${q.sub}</span>
            </span>
          </button>`
          )
          .join("");
      }
      dropdown.innerHTML = html;

      $$("[data-sr-service]", dropdown).forEach((el) => {
        el.addEventListener("click", () => {
          dropdown.classList.add("hidden");
          openOrderModal(el.dataset.srService);
        });
      });
      $$("[data-sr-doc]", dropdown).forEach((el) => {
        el.addEventListener("click", () => {
          dropdown.classList.add("hidden");
          openTrackModal(el.dataset.srDoc);
        });
      });
      $$("[data-sr-quick]", dropdown).forEach((el) => {
        el.addEventListener("click", () => {
          dropdown.classList.add("hidden");
          quickItems[Number(el.dataset.srQuick)].action();
        });
      });
    }

    dropdown.classList.remove("hidden");
    input.setAttribute("aria-expanded", "true");
  }

  /* ------------------------------------------------------------------------
     Quote Estimator
     ------------------------------------------------------------------------ */

  function updateQuickQuote() {
    const sel = $("#q-service");
    const rate = Number(sel.value) || 24;
    const eta = sel.options[sel.selectedIndex].dataset.eta || "24 hrs";
    const pages = Math.max(1, Number($("#q-pages").value) || 1);
    $("#q-total").textContent = `$${(rate * pages).toFixed(2)}`;
    $("#q-eta").textContent = eta;
  }

  function updateModalQuote() {
    const svc = $("#m-service").value;
    const pages = Math.max(1, Number($("#m-pages").value) || 1);
    const notary = $("#m-notary").checked ? 19 : 0;
    const total = servicePrice(svc) * pages + notary;
    $("#m-total").textContent = `$${total.toFixed(2)}`;
    $("#m-eta").textContent = serviceEta(svc);
  }

  /* ------------------------------------------------------------------------
     Modals
     ------------------------------------------------------------------------ */

  function openOrderModal(serviceId = "certified", prefill = {}) {
    if (serviceId) $("#m-service").value = serviceId;
    if (prefill.name) $("#m-doc-name").value = prefill.name;
    if (prefill.from) $("#m-from").value = prefill.from;
    if (prefill.to) $("#m-to").value = prefill.to;
    if (prefill.pages) $("#m-pages").value = prefill.pages;
    updateModalQuote();
    $("#order-modal").classList.remove("hidden");
    setTimeout(() => $("#m-doc-name").focus(), 40);
  }

  function openTrackModal(orderId = "") {
    $("#track-input").value = orderId;
    $("#track-result").classList.add("hidden");
    $("#track-modal").classList.remove("hidden");
    if (orderId) renderTrackLookup(orderId);
    setTimeout(() => $("#track-input").focus(), 40);
  }

  function closeModal(id) {
    $(`#${id}`).classList.add("hidden");
  }

  function renderTrackLookup(rawId) {
    const id = rawId.trim().toUpperCase();
    const box = $("#track-result");
    const doc = DOCUMENTS.find((d) => d.id === id);

    if (!doc) {
      box.className = "track-result";
      box.innerHTML = `No order found for <code>${id}</code>. Try <code>TC-4821</code>, <code>TC-4819</code>, or <code>TC-4804</code>.`;
      box.classList.remove("hidden");
      return;
    }

    box.className = "track-result";
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong>${doc.name}</strong>
        <span class="status-badge ${statusClass(doc.status)}">${doc.status}</span>
      </div>
      <div class="muted-sm">${doc.id} · ${doc.from} → ${doc.to} · ${doc.service}</div>
      <div class="mini-progress" style="width:100%;height:7px;margin-top:10px;"><span style="width:${doc.progress}%"></span></div>
      <div class="muted-sm" style="margin-top:6px;">Progress: <strong>${doc.progress}%</strong> · Last updated ${doc.updated}</div>
    `;
    box.classList.remove("hidden");
  }

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */

  function initTheme() {
    const saved = localStorage.getItem("transcheck-theme");
    const preferred =
      saved ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", preferred);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("transcheck-theme", next);
  }

  /* ------------------------------------------------------------------------
     Wire Events
     ------------------------------------------------------------------------ */

  function bindEvents() {
    // Sidebar navigation
    $$("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigate(el.dataset.nav);
      });
    });

    $("#menu-toggle").addEventListener("click", openSidebar);
    $("#sidebar-close").addEventListener("click", closeSidebar);
    $("#sidebar-backdrop").addEventListener("click", closeSidebar);

    // Theme toggle
    $("#theme-toggle").addEventListener("click", toggleTheme);

    // Notifications popover
    const notifBtn = $("#notif-btn");
    const notifPanel = $("#notif-panel");
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = notifPanel.classList.contains("hidden");
      notifPanel.classList.toggle("hidden", !willOpen);
      notifBtn.setAttribute("aria-expanded", String(willOpen));
    });

    $("#mark-read-btn").addEventListener("click", () => {
      $$(".notif-item.unread").forEach((li) => li.classList.remove("unread"));
      $("#notif-dot").classList.add("hidden");
      showToast("All notifications marked as read.");
    });

    // Global search
    const searchInput = $("#global-search");
    searchInput.addEventListener("input", () => performSearch(searchInput.value));
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) performSearch(searchInput.value);
    });
    $("#search-clear").addEventListener("click", () => {
      searchInput.value = "";
      performSearch("");
      searchInput.focus();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.key === "Escape") {
        $("#search-results").classList.add("hidden");
        notifPanel.classList.add("hidden");
        closeModal("order-modal");
        closeModal("track-modal");
        closeSidebar();
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) {
        $("#search-results").classList.add("hidden");
      }
      if (!e.target.closest(".notif-wrap")) {
        notifPanel.classList.add("hidden");
      }
    });

    // Service category filter pills
    $$("[data-service-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeServiceFilter = btn.dataset.serviceFilter;
        $$("[data-service-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        renderServiceCards("#services-grid", activeServiceFilter);
      });
    });

    // Recent doc status filter tabs
    $$("[data-doc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDocFilter = btn.dataset.docFilter;
        $$("[data-doc-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        renderRecentDocs();
      });
    });

    // All documents view status tabs
    $$("[data-all-doc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAllDocFilter = btn.dataset.allDocFilter;
        $$("[data-all-doc-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAllDocs();
      });
    });

    // Buttons that open modals or scroll
    $("#sidebar-new-order").addEventListener("click", () => openOrderModal("certified"));
    $("#topbar-upload-btn").addEventListener("click", () => openOrderModal("certified"));

    $$("[data-action='open-order']").forEach((btn) => {
      btn.addEventListener("click", () => openOrderModal(btn.dataset.service || "certified"));
    });
    $$("[data-action='open-track']").forEach((btn) => {
      btn.addEventListener("click", () => openTrackModal(""));
    });
    $$("[data-action='scroll-quote']").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#quote-panel").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    // Important options rows
    $$("[data-option]").forEach((row) => {
      row.addEventListener("click", () => {
        if (row.dataset.navShortcut) {
          navigate(row.dataset.navShortcut);
          return;
        }
        showToast(`${row.dataset.option} can be enabled during checkout.`);
      });
    });

    // Quick dropzone
    const dropzone = $("#quick-dropzone");
    const fileInput = $("#quick-file-input");
    const dropLabel = $("#dropzone-label");

    function handleFileSelect(file) {
      if (!file) return;
      dropLabel.innerHTML = `Selected: <strong></strong>`;
      dropLabel.querySelector("strong").textContent = file.name;
      showToast(`Ready to quote "${file.name}".`);
    }

    fileInput.addEventListener("change", () => handleFileSelect(fileInput.files[0]));
    ["dragenter", "dragover"].forEach((evt) =>
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      })
    );
    ["dragleave", "drop"].forEach((evt) =>
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
      })
    );
    dropzone.addEventListener("drop", (e) => {
      handleFileSelect(e.dataTransfer.files[0]);
    });

    // Quick Quote form
    ["#q-service", "#q-pages"].forEach((sel) => {
      $(sel).addEventListener("input", updateQuickQuote);
      $(sel).addEventListener("change", updateQuickQuote);
    });
    $("#quote-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const idx = $("#q-service").selectedIndex;
      const map = ["certified", "standard", "legal", "rush"];
      const file = fileInput.files[0];
      openOrderModal(map[idx] || "certified", {
        name: file ? file.name : "",
        from: $("#q-from").value,
        to: $("#q-to").value,
        pages: $("#q-pages").value
      });
    });

    // Order modal form
    ["#m-service", "#m-pages", "#m-notary"].forEach((sel) => {
      $(sel).addEventListener("input", updateModalQuote);
      $(sel).addEventListener("change", updateModalQuote);
    });

    $("#order-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#m-doc-name").value.trim();
      const svcId = $("#m-service").value;
      const svc = SERVICES.find((s) => s.id === svcId);
      const extMatch = name.split(".").pop();
      const ext = extMatch && extMatch.length <= 4 ? extMatch.toUpperCase() : "PDF";
      const newId = `TC-${4822 + DOCUMENTS.length}`;

      DOCUMENTS.unshift({
        id: newId,
        name,
        ext: ext === "DOCX" ? "DOC" : ext,
        extClass: ext === "DOCX" || ext === "DOC" ? "docx" : ext === "JPG" || ext === "PNG" ? "img" : "",
        from: langCode($("#m-from").value),
        to: langCode($("#m-to").value),
        service: svc ? svc.title : "Certified Translation",
        status: "In Progress",
        progress: 12,
        updated: "Just now"
      });

      renderRecentDocs();
      renderAllDocs();
      updateKPIs();
      closeModal("order-modal");
      e.target.reset();
      showToast(`Order ${newId} submitted! Translator assignment in progress.`);
    });

    // Track modal form
    $("#track-form").addEventListener("submit", (e) => {
      e.preventDefault();
      renderTrackLookup($("#track-input").value);
    });

    // Modal close buttons & backdrops
    $$("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.closeModal));
    });

    // Verify certificate form
    $("#verify-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = $("#verify-input").value.trim().toUpperCase();
      const box = $("#verify-result");
      const found = VALID_CERTS[code];
      if (found) {
        box.className = "verify-result ok";
        box.innerHTML = `<strong>✓ Valid Certificate (${code})</strong><br/>Document: ${found.doc}<br/>Issued: ${found.issued} · Signed by ${found.signer}`;
      } else {
        box.className = "verify-result err";
        box.innerHTML = `Certificate <code>${code || "—"}</code> was not found. Try <code>TC-CERT-88412</code>.`;
      }
      box.classList.remove("hidden");
    });

    // Add glossary term demo
    $("#add-term-btn").addEventListener("click", () => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>Visa Application</strong></td>
        <td>Solicitud de Visa</td>
        <td><span class="lang-chip">ES</span></td>
        <td>Immigration</td>
      `;
      $("#glossary-body").prepend(tr);
      showToast('Added sample term "Visa Application" to your glossary.');
    });

    // Support form
    $("#support-form").addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      showToast("Message sent! A coordinator will reply within 15 minutes.");
    });

    // Interface locale switch notice
    $("#ui-locale").addEventListener("change", (e) => {
      showToast(`Interface language preference saved (${e.target.value}).`);
    });

    // Account settings button
    $("#btn-account-menu").addEventListener("click", () => {
      showToast("Workspace settings opened for Nithya Nair.");
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  initTheme();
  renderServiceCards("#services-grid", activeServiceFilter);
  renderServiceCards("#services-grid-full", "all");
  renderRecentDocs();
  renderAllDocs();
  updateKPIs();
  updateQuickQuote();
  updateModalQuote();
  bindEvents();
})();
