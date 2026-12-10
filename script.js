
const apps = [
  {
    name: "EDUTERIA",
    icon: "ED",
    emoji: "📚",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtIgStFQLzO4qgVHc5WhyWJbsSt8_My0LGxSw1DdQFuw&s=10",
    subtitle: "Online Learning",
    url: "https://all.codewithvivek.qzz.io/eduteria"
  },
  {
    name: "APNA COLLEGE",
    icon: "AC",
    emoji: "🎓",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3_8FUEXnjLbE93mxxJ_UVVPCMYBtFzgH8GAzzkYoU9w&s=10",
    subtitle: "Online Learning",
    url: "https://pandeyji-apnacollage.netlify.app/"
  },
  {
    name: "PHYSICS WALLAH",
    icon: "PW",
    emoji: "📘",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsPPJTx84nqujONE6xGDPWGjwhuKiN6-RoEl7hn5PmSg&s",
    subtitle: "Online Learning",
    url: "https://www.pw.live/"
  },
  {
    name: "SACHIN ACADEMY",
    icon: "SA",
    emoji: "📖",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWAJafOLVT1o5OJIAZwKwameRraSv1K4KBQNDj1J09ww&s=10",
    subtitle: "Online Learning",
    url: "https://sachinweb.pages.dev/"
  },
  {
    name: "UTKARSH",
    icon: "UT",
    emoji: "🎯",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7phjI8G04kj2dH81kZMQEzSe3O-G4bQvTVR2tWocqRQ&s",
    subtitle: "Online Learning",
    url: "https://brijesheditor.github.io/Gyan-Sprint/rao.html"
  },
  {
    name: "KGS",
    icon: "KGS",
    emoji: "📚",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREKDmcV-Z0RVf6IH1tntVQUQoZFGGi-I_7DD-RkKkjHA&s=10",
    subtitle: "Online Learning",
    url: "https://www.study-mate.in/batches"
  },
  {
    name: "NEXT TOPPERS",
    icon: "NT",
    emoji: "🏆",
    logo: "https://i.pinimg.com/736x/8c/18/fd/8c18fdf05a69fcafe789f6d2db1d4d33.jpg",
    subtitle: "Study Platform",
    url: "https://nexttoppers.com/"
  },
  {
    name: "SELECTION WAY TEST",
    icon: "SWT",
    emoji: "🎯",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRquIqVyakcgsPuAsFkSm34nPLKZ_IY2W0-Rj5sd1-T-g&s=10",
    subtitle: "Exam Preparation",
    url: "https://www.google.com/search?q=Mission+JEET+official"
  },
  {
    name: "CLASS PLUS",
    icon: "CP",
    emoji: "🔬",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY81Isy4EsboyU4EHM9w8xRaTDyxB6AwyAC76uH1Xn6Q&s=10",
    subtitle: "Online Classes",
    url: "https://brijesheditor.github.io/Gyan-Sprint/rao.html"
  },
  {
    name: "RAO SAHAB",
    icon: "RS",
    emoji: "👨‍🏫",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHMaG9ppXYnnNOgOtCpCiGlPkBFLiI4uu1AN43GwkkLQ&s=10",
    subtitle: "Rao & Sahab",
    url: "https://brijesheditor.github.io/Gyan-Sprint/profile.html"
  },
  {
    name: "KGS TEST",
    icon: "KGS",
    emoji: "📝",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREKDmcV-Z0RVf6IH1tntVQUQoZFGGi-I_7DD-RkKkjHA&s=10",
    subtitle: "Learning Platform",
    url: "https://test.study-mate.in/batches"
  },
  {
    name: "GYAN SPRINT BOOKS",
    icon: "PB",
    emoji: "📚",
    logo: "https://files.catbox.moe/1wwjyz.jpg",
    subtitle: "Books & Study Material",
    url: "https://t.me/+4udjOfHg6UY0NTFl"
  },
  {
    name: "UNACADEMY",
    icon: "UA",
    emoji: "🎓",
    logo: "https://www.google.com/s2/favicons?domain=unacademy.com&sz=128",
    subtitle: "Online Classes",
    url: "https://unacademy.com/"
  },
  {
    name: "RWA",
    icon: "RWA",
    emoji: "🏆",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm0WVg13v36fnOpxRdVYr22dvqBq8We-qyvzzzMw59nQ&s",
    subtitle: "Exam Preparation",
    url: "https://studybeepro.site/rwax/"
  },
  {
    name: "SELECTION WAY",
    icon: "SW",
    emoji: "🏆",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRquIqVyakcgsPuAsFkSm34nPLKZ_IY2W0-Rj5sd1-T-g&s=10",
    subtitle: "Exam Preparation",
    url: "https://brijesheditor.github.io/Website-/"
  }
];

const activeList = document.getElementById("tab-active");
const favoritesList = document.getElementById("tab-favorites");
const searchInput = document.getElementById("searchInput");
const headerCount = document.getElementById("header-count");
const sectionLabel = document.getElementById("section-label");

const popupModal = document.getElementById("popupModal");
const serverModal = document.getElementById("serverModal");
const themeModal = document.getElementById("themeModal");

let currentTab = "active";
let favorites = [];

try {
  favorites = JSON.parse(
    localStorage.getItem("modgyansprint_favorites") || "[]"
  );

  if (!Array.isArray(favorites)) favorites = [];
} catch (error) {
  favorites = [];
}

function saveFavorites() {
  try {
    localStorage.setItem(
      "modgyansprint_favorites",
      JSON.stringify(favorites)
    );
  } catch (error) {}
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function renderApps() {
  const query = (searchInput?.value || "").trim().toLowerCase();

  const source = currentTab === "favorites"
    ? apps.filter(app => favorites.includes(app.name))
    : apps;

  const filtered = source.filter(app =>
    app.name.toLowerCase().includes(query) ||
    app.subtitle.toLowerCase().includes(query)
  );

  const target = currentTab === "favorites"
    ? favoritesList
    : activeList;

  if (!target) return;

  target.innerHTML = filtered.map(app => {
    const isFav = favorites.includes(app.name);

    return `
      <div class="app-card">
        <div class="app-info">
          <img
            class="app-icon"
            src="${safeText(app.logo)}"
            alt="${safeText(app.name)}"
            loading="lazy"
            onerror="this.style.display='none'"
          >

          <div class="app-details">
            <span class="app-name">
              ${safeText(app.name)}
            </span>

            <span class="app-tag">
              ${safeText(app.subtitle)}
            </span>
          </div>
        </div>

        <div class="app-actions">
          <button
            class="fav-btn ${isFav ? "active" : ""}"
            type="button"
            data-favorite="${safeText(app.name)}"
            aria-label="Toggle favorite"
          >
            <i class="fa-solid fa-heart"></i>
          </button>

          <a
            class="open-btn"
            href="${safeText(app.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            OPEN
          </a>
        </div>
      </div>
    `;
  }).join("");

  if (filtered.length === 0) {
    target.innerHTML = `
      <p style="text-align:center;padding:24px;color:var(--text-secondary)">
        ${currentTab === "favorites"
          ? "No favorites saved yet."
          : "No apps found."}
      </p>
    `;
  }

  target.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-favorite");

      favorites = favorites.includes(name)
        ? favorites.filter(item => item !== name)
        : [...favorites, name];

      saveFavorites();
      renderApps();
    });
  });

  if (headerCount) {
    headerCount.textContent = filtered.length + " Available";
  }
}

function filterApps() {
  renderApps();
}

function switchTab(tab) {
  currentTab = tab === "favorites" ? "favorites" : "active";

  activeList?.classList.toggle(
    "hidden",
    currentTab !== "active"
  );

  favoritesList?.classList.toggle(
    "hidden",
    currentTab !== "favorites"
  );

  document.getElementById("nav-active")
    ?.classList.toggle("active", currentTab === "active");

  document.getElementById("nav-favorites")
    ?.classList.toggle("active", currentTab === "favorites");

  if (sectionLabel) {
    sectionLabel.textContent = currentTab === "active"
      ? "All Active App"
      : "Favorite Apps";
  }

  renderApps();
}

function openThemeModal() {
  if (themeModal) themeModal.style.display = "flex";
}

function closeThemeModal() {
  if (themeModal) themeModal.style.display = "none";
}

function setTheme(theme) {
  const allowedThemes = [
    "white",
    "black",
    "neon-gold",
    "neon-cyberpunk"
  ];

  if (!allowedThemes.includes(theme)) return;

  document.body.setAttribute("data-theme", theme);

  try {
    localStorage.setItem("modgyansprint_theme", theme);
  } catch (error) {}

  closeThemeModal();
  showToast("Theme updated");
}

function closePopup() {
  if (popupModal) popupModal.style.display = "none";
}

function closeServerModal() {
  if (serverModal) serverModal.style.display = "none";
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}



function initializeApp() {
  // Hide splash screen after app initialization
  const splashScreen = document.getElementById("splash-screen");

  if (splashScreen) {
    setTimeout(() => {
      splashScreen.classList.add("hide-splash");
    }, 900);
  }

  try {
    const savedTheme = localStorage.getItem("modgyansprint_theme");

    if (savedTheme) {
      document.body.setAttribute("data-theme", savedTheme);
    }
  } catch (error) {}

  if (!activeList || !favoritesList) {
    console.error("App list container not found in index.html");
    return;
  }

  activeList.classList.remove("hidden");
  activeList.style.display = "flex";

  if (searchInput) {
    searchInput.addEventListener("input", filterApps);
  }

  [popupModal, serverModal, themeModal].forEach(modal => {
    modal?.addEventListener("click", event => {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    });
  });

  renderApps();

  try {
    if (!sessionStorage.getItem("modgyansprint_popup_seen")) {
      setTimeout(() => {
        if (popupModal) popupModal.style.display = "flex";
        sessionStorage.setItem("modgyansprint_popup_seen", "1");
      }, 700);
    }
  } catch (error) {}
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
