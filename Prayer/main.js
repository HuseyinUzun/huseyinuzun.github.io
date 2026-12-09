document.addEventListener("DOMContentLoaded", () => {
    initGreeting();
    initTheme();
    initFontSize();
    initDuaFilter();
    initScrollTop();
});

function greet(event) {
    if (event) event.preventDefault();

    const input = document.getElementById("nameInput");
    const greetingBox = document.getElementById("greetingText");
    if (!input || !greetingBox) return;

    const name = input.value.trim();
    if (!name) {
        greetingBox.textContent = "Lütfen isminizi girin.";
        greetingBox.className = "alert alert-warning text-center mt-2 mb-3";
        return;
    }

    localStorage.setItem("visitorName", name);
    renderGreeting(name);
    input.value = "";
}

function renderGreeting(name) {
    const greetingBox = document.getElementById("greetingText");
    if (!greetingBox) return;

    greetingBox.textContent = `Merhaba ${name}, Allah okuduğun sure ve duaları kabul etsin.`;
    greetingBox.className = "alert alert-success text-center mt-2 mb-3";
}

function initGreeting() {
    const savedName = localStorage.getItem("visitorName");
    if (savedName) renderGreeting(savedName);

    const form = document.getElementById("greetingForm");
    if (form) form.addEventListener("submit", greet);
}

function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);

    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            applyTheme(next);
            localStorage.setItem("theme", next);
        });
    }
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
        toggleBtn.textContent = theme === "dark" ? "Gündüz Modu" : "Gece Modu";
    }
}

let currentFontSize = parseInt(localStorage.getItem("fontSize"), 10) || 16;

function initFontSize() {
    document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);

    const incBtn = document.getElementById("fontInc");
    const decBtn = document.getElementById("fontDec");

    if (incBtn) incBtn.addEventListener("click", () => updateFontSize(2));
    if (decBtn) decBtn.addEventListener("click", () => updateFontSize(-2));
}

function updateFontSize(delta) {
    currentFontSize = Math.min(24, Math.max(13, currentFontSize + delta));
    document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
    localStorage.setItem("fontSize", currentFontSize);
}

function initDuaFilter() {
    const searchInput = document.getElementById("duaSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".dua-card[data-category]");
    const groupHeadings = document.querySelectorAll(".group-heading[data-group]");
    const emptyMsg = document.getElementById("noResultsMsg");

    if (!cards.length) return;

    let activeCategory = "all";

    function filterCards() {
        const query = (searchInput ? searchInput.value : "").toLocaleLowerCase("tr").trim();
        let visibleCount = 0;
        const visibleGroups = new Set();

        cards.forEach((card) => {
            const category = card.getAttribute("data-category");
            const text = card.textContent.toLocaleLowerCase("tr");
            const matchesCategory = activeCategory === "all" || category === activeCategory;
            const matchesSearch = !query || text.includes(query);

            if (matchesCategory && matchesSearch) {
                card.style.display = "";
                visibleGroups.add(category);
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        groupHeadings.forEach((heading) => {
            const group = heading.getAttribute("data-group");
            heading.style.display = visibleGroups.has(group) ? "" : "none";
        });

        if (emptyMsg) {
            emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
        }
    }

    if (searchInput) searchInput.addEventListener("input", filterCards);

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-filter");
            filterCards();
        });
    });

    // Menüden bir duaya tıklandığında filtreyi sıfırla ve mobil menüyü kapat
    document.querySelectorAll(".menu-anchor").forEach((link) => {
        link.addEventListener("click", () => {
            if (activeCategory !== "all" || (searchInput && searchInput.value)) {
                activeCategory = "all";
                if (searchInput) searchInput.value = "";
                filterButtons.forEach((b) => b.classList.toggle("active", b.getAttribute("data-filter") === "all"));
                filterCards();
            }
            const navbarCollapse = document.getElementById("navbarNav");
            if (navbarCollapse && navbarCollapse.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
            }
        });
    });
}

function initScrollTop() {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) return;

    window.addEventListener("scroll", () => {
        btn.style.display = window.scrollY > 350 ? "flex" : "none";
    });

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
