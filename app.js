(() => {
  "use strict";

  const CATEGORIES = [
    {
      id: "birth",
      title: "Birth Certificates",
      subtitle: "Vital Record · Certified",
      group: "vital",
      badge: "Popular",
      badgeType: "core",
      color: "sky",
      price: "$24/page",
      turnaround: "24 hrs",
      cert: "USCIS Included",
      featured: true,
      description:
        "Accurate, word-for-word certified translations of official birth records accepted by USCIS, embassies, schools, and registrars worldwide.",
      examples: [
        "Long-Form Birth Certificate",
        "Short-Form Birth Extract",
        "Hospital Birth Record",
        "Adoption Certificate",
        "Late Registration Affidavit",
        "Multilingual Civil Extract"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/><path d="m17.5 3.5 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/></svg>`
    },
    {
      id: "marriage",
      title: "Marriage Certificates",
      subtitle: "Vital Record · Certified",
      group: "vital",
      badge: "Popular",
      badgeType: "core",
      color: "rose",
      price: "$24/page",
      turnaround: "24 hrs",
      cert: "Embassy Ready",
      featured: true,
      description:
        "Official translations of marriage licenses, civil union records, and divorce decrees formatted faithfully to preserve stamps, signatures, and seals.",
      examples: [
        "Civil Marriage Certificate",
        "Religious Marriage Record",
        "Marriage License & Application",
        "Divorce Decree / Judgment",
        "Certificate of No Impediment",
        "Domestic Partnership Record"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/><path d="M12 6.5 10.6 5a1.5 1.5 0 0 1 2.1-2.1L12 3.6l-.7-.7A1.5 1.5 0 0 1 13.4 5L12 6.5Z"/></svg>`
    },
    {
      id: "educational",
      title: "Educational Certificates",
      subtitle: "Academic · Verified",
      group: "education",
      badge: "Core",
      badgeType: "core",
      color: "violet",
      price: "$24/page",
      turnaround: "24–36 hrs",
      cert: "University Ready",
      featured: true,
      description:
        "Transcripts, diplomas, and degree certificates translated accurately with clear grade tables and institution names for admissions and credential evaluations.",
      examples: [
        "Degree & Diploma Certificate",
        "Academic Transcript / Marksheet",
        "High School Leaving Certificate",
        "Course Syllabus & Description",
        "Recommendation Letter",
        "Enrollment Verification Letter"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/></svg>`
    },
    {
      id: "identity",
      title: "Identity Documents",
      subtitle: "ID & Travel · Fast Track",
      group: "identity",
      badge: "Core",
      badgeType: "core",
      color: "blue",
      price: "$22/page",
      turnaround: "12–24 hrs",
      cert: "Certified Copy",
      featured: true,
      description:
        "Fast, confidential translation of government-issued identification cards, passports, and driver's licenses with zero-retention privacy options.",
      examples: [
        "Passport Bio & Stamp Pages",
        "National Identity Card",
        "Driver's License (Front & Back)",
        "Residence Permit / Green Card",
        "Voter or Tax ID Card",
        "Name Change Certificate"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.2"/><path d="M13 10h6M13 14h4"/></svg>`
    },
    {
      id: "legal",
      title: "Legal Documents",
      subtitle: "Legal · Specialist",
      group: "legal",
      badge: "Specialist",
      badgeType: "core",
      color: "amber",
      price: "$28/page",
      turnaround: "24–48 hrs",
      cert: "Notary Optional",
      featured: true,
      description:
        "Handled exclusively by legal translation specialists using precise terminology for courts, law firms, notarizations, and cross-border agreements.",
      examples: [
        "Power of Attorney",
        "Sworn Affidavits & Statements",
        "Court Orders & Judgments",
        "Contracts & Agreements",
        "Property Deeds & Wills",
        "Corporate Incorporation Papers"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-2.5 6a2.5 2.5 0 0 0 5 0L5 7Z"/><path d="m19 7-2.5 6a2.5 2.5 0 0 0 5 0L19 7Z"/><path d="M8 21h8"/></svg>`
    },
    {
      id: "immigration",
      title: "Immigration & Visa",
      subtitle: "Travel · Official",
      group: "identity",
      badge: "Popular",
      badgeType: "",
      color: "teal",
      price: "$24/page",
      turnaround: "24 hrs",
      cert: "USCIS Included",
      featured: false,
      description:
        "Complete immigration packet translation covering visa filings, police clearance certificates, sponsorship letters, and residency dossiers.",
      examples: [
        "Visa Application Support Docs",
        "Police Clearance Certificate",
        "Sponsorship / Invitation Letter",
        "Entry & Exit Travel History",
        "Work Permit Documentation",
        "Refugee / Asylum Filings"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`
    },
    {
      id: "medical",
      title: "Medical & Health Records",
      subtitle: "Healthcare · Confidential",
      group: "vital",
      badge: "NDA Protected",
      badgeType: "",
      color: "emerald",
      price: "$26/page",
      turnaround: "24–48 hrs",
      cert: "Certified Copy",
      featured: false,
      description:
        "Private, accurate translations of clinical notes, vaccination records, and insurance documentation reviewed by subject-matter linguists.",
      examples: [
        "Vaccination / Immunization Card",
        "Discharge Summary",
        "Lab & Diagnostic Reports",
        "Medical Prescriptions",
        "Health Insurance Claims",
        "Doctor's Fitness Letter"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v6M9 11h6"/></svg>`
    },
    {
      id: "financial",
      title: "Financial & Tax Records",
      subtitle: "Official · Confidential",
      group: "legal",
      badge: "Encrypted",
      badgeType: "",
      color: "blue",
      price: "$25/page",
      turnaround: "24–48 hrs",
      cert: "Certified Copy",
      featured: false,
      description:
        "Precise formatting of bank statements, tax returns, payslips, and employment letters required for loans, visas, and audits.",
      examples: [
        "Bank Account Statements",
        "Annual Tax Returns",
        "Salary Slips & Pay Stubs",
        "Employment Verification Letter",
        "Audit & Balance Reports",
        "Proof of Funds Letter"
      ],
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M9 21v-5h6v5"/><path d="M9 11h6"/></svg>`
    }
  ];

  let activeFilter = "all";
  let searchQuery = "";
  let currentCategory = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(message) {
    const container = $("#toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function renderCategories() {
    const grid = $("#categories-grid");
    const empty = $("#empty-state");
    const summary = $("#results-summary");
    const q = searchQuery.trim().toLowerCase();

    const filtered = CATEGORIES.filter((cat) => {
      const matchesGroup = activeFilter === "all" || cat.group === activeFilter;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        cat.examples.some((ex) => ex.toLowerCase().includes(q))
      );
    });

    $("#stat-count").textContent = String(CATEGORIES.length);
    summary.textContent = `Showing ${filtered.length} of ${CATEGORIES.length} public document categories.`;

    if (!filtered.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = filtered
      .map(
        (cat) => `
      <article class="cat-card ${cat.featured ? "featured" : ""}" tabindex="0" role="button" aria-label="View ${cat.title} details" data-cat-id="${cat.id}">
        <div class="cat-top">
          <div class="cat-icon ${cat.color}" aria-hidden="true">${cat.icon}</div>
          <span class="cat-badge ${cat.badgeType}">${cat.badge}</span>
        </div>
        <div class="cat-body">
          <h3>${cat.title}</h3>
          <p class="cat-desc">${cat.description}</p>
          <div class="cat-chips">
            ${cat.examples.slice(0, 2).map((ex) => `<span class="cat-chip">${ex}</span>`).join("")}
            <span class="cat-chip">+${cat.examples.length - 2} more</span>
          </div>
        </div>
        <div class="cat-foot">
          <span class="cat-price">${cat.price} · ${cat.turnaround}</span>
          <span class="cat-action">View →</span>
        </div>
      </article>`
      )
      .join("");

    $$("[data-cat-id]", grid).forEach((card) => {
      const open = () => openModal(card.dataset.catId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(catId) {
    const cat = CATEGORIES.find((c) => c.id === catId);
    if (!cat) return;
    currentCategory = cat;

    const iconEl = $("#modal-icon");
    iconEl.className = `cat-icon ${cat.color}`;
    iconEl.innerHTML = cat.icon;

    $("#modal-title").textContent = cat.title;
    $("#modal-subtitle").textContent = cat.subtitle;
    $("#modal-desc").textContent = cat.description;
    $("#modal-eta").textContent = cat.turnaround;
    $("#modal-price").textContent = cat.price;
    $("#modal-cert").textContent = cat.cert;
    $("#modal-examples").innerHTML = cat.examples.map((ex) => `<li>${ex}</li>`).join("");

    $("#detail-modal").classList.remove("hidden");
  }

  function closeModal() {
    $("#detail-modal").classList.add("hidden");
  }

  function initTheme() {
    const saved = localStorage.getItem("transcheck-theme");
    const preferred =
      saved ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", preferred);
  }

  function bindEvents() {
    const searchInput = $("#category-search");
    const clearBtn = $("#search-clear");

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      clearBtn.classList.toggle("hidden", !searchQuery.trim());
      renderCategories();
    });

    clearBtn.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      renderCategories();
      searchInput.focus();
    });

    $$("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        $$("[data-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        renderCategories();
      });
    });

    $("#reset-filters-btn").addEventListener("click", () => {
      activeFilter = "all";
      searchQuery = "";
      searchInput.value = "";
      clearBtn.classList.add("hidden");
      $$("[data-filter]").forEach((b) => {
        const isAll = b.dataset.filter === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });
      renderCategories();
    });

    const gridBtn = $("#view-grid-btn");
    const listBtn = $("#view-list-btn");
    const gridEl = $("#categories-grid");

    gridBtn.addEventListener("click", () => {
      gridEl.classList.remove("list-view");
      gridBtn.classList.add("active");
      gridBtn.setAttribute("aria-pressed", "true");
      listBtn.classList.remove("active");
      listBtn.setAttribute("aria-pressed", "false");
    });

    listBtn.addEventListener("click", () => {
      gridEl.classList.add("list-view");
      listBtn.classList.add("active");
      listBtn.setAttribute("aria-pressed", "true");
      gridBtn.classList.remove("active");
      gridBtn.setAttribute("aria-pressed", "false");
    });

    $("#theme-toggle").addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("transcheck-theme", next);
    });

    $("#header-upload-btn").addEventListener("click", () => openModal("birth"));
    $("#bundle-btn").addEventListener("click", () => {
      showToast("Multi-document bundle request started — pick your first category.");
      openModal("birth");
    });

    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    $("#quick-request-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const from = $("#req-from").value;
      const to = $("#req-to").value;
      const title = currentCategory ? currentCategory.title : "Public Document";
      closeModal();
      showToast(`Started ${title} translation request (${from} → ${to}).`);
    });
  }

  initTheme();
  renderCategories();
  bindEvents();
})();
