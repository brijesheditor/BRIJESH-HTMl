
/* =====================================
   MODGYANSPRINT V2 - APP DATA
===================================== */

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
    url: "https://physicswallah.studybeepro.in/auth"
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
    url: "https://nt.studybeepro.site/index.html"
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
    name: "VIDYAGRAM",
    icon: "VG",
    emoji: "👨‍🏫",
    logo: "https://i.postimg.cc/FsRqbBxp/file-0000000046b0820babe3587df64706c1.png",
    subtitle: "Smart learning Platform",
    url: "https://vidyagram.studybeepro.site"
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
    logo: "https://imgbasket.com/i/OulzGZkOq5g23NF4ecPUTw.png",
    subtitle: "Books & Study Material",
    url: "https://t.me/+4udjOfHg6UY0NTFl"
  },
  {
    name: "UNACADEMY",
    icon: "UA",
    emoji: "🎓",
    logo: "https://www.google.com/s2/favicons?domain=unacademy.com&sz=128",
    subtitle: "Online Classes",
    url: "https://studyastra.xyz/unacademy"
  },
  {
    name: "RWA",
    icon: "RWA",
    emoji: "🏆",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm0WVg13v36fnOpxRdVYr22dvqBq8We-qyvzzzMw59nQ&s",
    subtitle: "Exam Preparation",
    url: "http://rwa.studybeepro.site"
  },
  {
    name: "SELECTION WAY",
    icon: "SW",
    emoji: "🏆",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRquIqVyakcgsPuAsFkSm34nPLKZ_IY2W0-Rj5sd1-T-g&s=10",
    subtitle: "Exam Preparation",
    url: "https://studyastra.xyz/selection-way"
  }
];

/* ELEMENTS */

const activeList = document.getElementById("tab-active");
const favoritesList = document.getElementById("tab-favorites");
const searchInput = document.getElementById("searchInput");
const headerCount = document.getElementById("header-count");
const sectionLabel = document.getElementById("section-label");

const popupModal = document.getElementById("popupModal");
const serverModal = document.getElementById("serverModal");
const themeModal = document.getElementById("themeModal");
const appDetailsModal = document.getElementById("appDetailsModal");

let currentTab = "active";
let selectedApp = null;
let favorites = [];

try {
  favorites = JSON.parse(
    localStorage.getItem("modgyansprint_favorites") || "[]"
  );

  if (!Array.isArray(favorites)) favorites = [];
} catch (error) {
  favorites = [];
}

/* SAFE TEXT */

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* FAVORITES */

function saveFavorites() {
  try {
    localStorage.setItem(
      "modgyansprint_favorites",
      JSON.stringify(favorites)
    );
  } catch (error) {}
}










// =====================================
// MODGYANSPRINT DEVICE VERIFICATION
// 24 HOURS LOCAL STORAGE SYSTEM
// =====================================

const AUTH_VALIDITY_MS = 24 * 60 * 60 * 1000;

function openAroLinks() {
    const apiToken = "0aa19e644db340e405f3b7654cdc70f70d705966";
    const targetUrl =
        "https://vidyagramkey.madxrohitbihar-1ce.workers.dev/";

    const apiUrl =
        `https://arolinks.com/api?api=${apiToken}&url=${encodeURIComponent(targetUrl)}`;

    const msg = document.getElementById("status-msg");

    msg.textContent = "Generating Verification Link...";
    msg.style.color = "var(--neon-cyan)";

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error("Network error");
            return response.json();
        })
        .then(data => {
            if (data.status === "success" && data.shortenedUrl) {
                window.location.href = data.shortenedUrl;
            } else {
                throw new Error("Link generation failed");
            }
        })
        .catch(() => {
            msg.textContent = "Unable to generate link. Try again.";
            msg.style.color = "#ff4444";
        });
}


// VERIFY ACCESS KEY
function verifyUserKey() {

    const input = document.getElementById("accessKeyInput");
    const msg = document.getElementById("status-msg");

    const userKey = input.value.trim().toUpperCase();

    if (
        userKey.length !== 20 ||
        !userKey.startsWith("MAD") ||
        !userKey.endsWith("APP")
    ) {
        msg.textContent = "Invalid Access Key!";
        msg.style.color = "#ff4444";
        return;
    }

    try {

        const usedKeys = JSON.parse(
            localStorage.getItem("usedKeysRegistry") || "{}"
        );

        if (usedKeys[userKey]) {
            msg.textContent = "This key has already been used!";
            msg.style.color = "#ff4444";
            return;
        }

        const now = Date.now();

        usedKeys[userKey] = now;

        localStorage.setItem(
            "usedKeysRegistry",
            JSON.stringify(usedKeys)
        );

        localStorage.setItem(
            "appAuthExpiry",
            String(now + AUTH_VALIDITY_MS)
        );

        showVerificationSuccess();

    } catch (error) {

        msg.textContent = "Browser storage unavailable!";
        msg.style.color = "#ff4444";

    }
}


// SHOW SUCCESS PAGE
function showVerificationSuccess() {

    const form = document.querySelector(
        "#authScreenWrapper .auth-card:not(#authSuccessScreen)"
    );

    const success = document.getElementById(
        "authSuccessScreen"
    );

    if (form) form.style.display = "none";

    if (success) success.style.display = "block";

    showToast("Verification Successful!");
}


// CONTINUE TO HOME
function continueToSite() {

    const wrapper = document.getElementById(
        "authScreenWrapper"
    );

    if (wrapper) {
        wrapper.style.display = "none";
    }

    showToast("Welcome to MODGYANSPRINT!");
}


// CHECK 24 HOURS
function checkAuthStatus() {

    const wrapper = document.getElementById(
        "authScreenWrapper"
    );

    if (!wrapper) return;

    let expiry = 0;

    try {
        expiry = Number(
            localStorage.getItem("appAuthExpiry") || 0
        );
    } catch (error) {}

    const verified = expiry > Date.now();

    if (verified) {

        wrapper.style.display = "none";

    } else {

        wrapper.style.display = "flex";

        const form = document.querySelector(
            "#authScreenWrapper .auth-card:not(#authSuccessScreen)"
        );

        const success = document.getElementById(
            "authSuccessScreen"
        );

        if (form) form.style.display = "block";

        if (success) success.style.display = "none";

        // Expired verification
        try {
            localStorage.removeItem("appAuthExpiry");
        } catch (error) {}

    }
}









/* RENDER APPS */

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

  if (filtered.length === 0) {
    target.innerHTML = `
      <p class="no-data">
        ${currentTab === "favorites"
          ? "No favorites saved yet."
          : "No apps found."}
      </p>
    `;
  } else {
    target.innerHTML = filtered.map((app, index) => {
      const isFav = favorites.includes(app.name);

      return `
        <article
          class="app-card"
          data-app-index="${apps.indexOf(app)}"
          tabindex="0"
          role="button"
          aria-label="View ${safeText(app.name)} details"
        >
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
              aria-label="Toggle favorite for ${safeText(app.name)}"
            >
              <i class="fa-solid fa-heart"></i>
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  /* APP CARD CLICK */

  target.querySelectorAll("[data-app-index]").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest("[data-favorite]")) return;

      const index = Number(card.dataset.appIndex);
      const app = apps[index];

      if (app) openAppDetails(app);
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        const app = apps[Number(card.dataset.appIndex)];

        if (app) openAppDetails(app);
      }
    });
  });

  /* FAVORITE BUTTON */

  target.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();

      const name = button.getAttribute("data-favorite");

      favorites = favorites.includes(name)
        ? favorites.filter(item => item !== name)
        : [...favorites, name];

      saveFavorites();
      renderApps();
      showToast(
        favorites.includes(name)
          ? "Added to Favorites"
          : "Removed from Favorites"
      );
    });
  });

  if (headerCount) {
    headerCount.textContent = filtered.length + " Available";
  }
}

/* APP DETAILS POPUP */

function openAppDetails(app) {
  if (!app || !appDetailsModal) return;

  selectedApp = app;

  const logo = document.getElementById("detailsAppLogo");
  const name = document.getElementById("detailsAppName");
  const subtitle = document.getElementById("detailsAppSubtitle");

  if (logo) {
    logo.src = app.logo;
    logo.alt = app.name;
    logo.onerror = function () {
      this.style.display = "none";
    };
    logo.style.display = "block";
  }

  if (name) name.textContent = app.name;
  if (subtitle) subtitle.textContent = app.subtitle;

  appDetailsModal.style.display = "flex";
  appDetailsModal.setAttribute("aria-hidden", "false");
}

function closeAppDetails() {
  if (appDetailsModal) {
    appDetailsModal.style.display = "none";
    appDetailsModal.setAttribute("aria-hidden", "true");
  }

  selectedApp = null;
}

/* OPEN APP ONLY AFTER BUTTON CLICK */

function openSelectedApp() {
  if (!selectedApp || !selectedApp.url) {
    showToast("Application link not available");
    return;
  }

  const url = selectedApp.url;

  // Open directly from the button click to avoid popup blocking.
  const newWindow = window.open(url, "_blank", "noopener,noreferrer");

  if (!newWindow) {
    showToast("Please allow pop-ups in your browser");
    return;
  }

  closeAppDetails();
}

/* SEARCH */

function filterApps() {
  renderApps();
}

/* TAB SWITCHING */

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
      ? "All Active Apps"
      : "Favorite Apps";
  }

  renderApps();
}

/* THEME */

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

/* COMMUNITY POPUP */

function openCommunityPopup() {
  if (popupModal) popupModal.style.display = "flex";
}

function closePopup() {
  if (popupModal) popupModal.style.display = "none";
}

/* SERVER MODAL - KEPT FOR FUTURE USE */

function closeServerModal() {
  if (serverModal) serverModal.style.display = "none";
}

/* TOAST */

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* INITIALIZE */

function initializeApp() {
   checkAuthStatus();
   
  const splashScreen = document.getElementById("splash-screen");

  try {
    const savedTheme = localStorage.getItem("modgyansprint_theme");

    if (savedTheme) {
      document.body.setAttribute("data-theme", savedTheme);
    }
  } catch (error) {}

  if (!activeList || !favoritesList) {
    console.error("App list container not found in index.html");

    if (splashScreen) {
      splashScreen.classList.add("hide-splash");
    }

    return;
  }

  activeList.classList.remove("hidden");
  favoritesList.classList.add("hidden");

  if (searchInput) {
    searchInput.addEventListener("input", filterApps);
  }

  [popupModal, serverModal, themeModal, appDetailsModal].forEach(modal => {
    modal?.addEventListener("click", event => {
      if (event.target === modal) {
        modal.style.display = "none";

        if (modal === appDetailsModal) {
          selectedApp = null;
          modal.setAttribute("aria-hidden", "true");
        }
      }
    });
  });

  renderApps();

  // Hide splash after app content is ready.
  if (splashScreen) {
    setTimeout(() => {
      splashScreen.classList.add("hide-splash");
    }, 850);
  }

  // Community popup once per browser session.
  try {
    if (!sessionStorage.getItem("modgyansprint_popup_seen")) {
      setTimeout(() => {
        if (popupModal) popupModal.style.display = "flex";
        sessionStorage.setItem("modgyansprint_popup_seen", "1");
      }, 1600);
    }
  } catch (error) {}
}

/* ESCAPE KEY CLOSES MODALS */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeAppDetails();
    closeThemeModal();
    closePopup();
    closeServerModal();
  }
});

/* START */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}


/* NOTIFICATION LIKE SYSTEM */

window.notificationLiked = false;

try {
    window.notificationLiked =
        localStorage.getItem("modgyansprint_notification_like") === "true";
} catch (error) {
    console.log("Like storage unavailable");
}

window.updateNotificationLike = function () {
    const button = document.getElementById("notificationLike");

    if (!button) return;

    const baseLikes = 638272;
    const totalLikes = baseLikes + (window.notificationLiked ? 1 : 0);

    button.classList.toggle("liked", window.notificationLiked);

    button.innerHTML = `
        <i class="${window.notificationLiked ? "fa-solid" : "fa-regular"} fa-heart"></i>
        <span>${totalLikes.toLocaleString("en-IN")} Likes</span>
    `;
};

window.toggleNotificationLike = function () {
    window.notificationLiked = !window.notificationLiked;

    try {
        localStorage.setItem(
            "modgyansprint_notification_like",
            String(window.notificationLiked)
        );
    } catch (error) {
        console.log("Like could not be saved");
    }

    window.updateNotificationLike();
};

window.openNotification = function () {
    const modal = document.getElementById("notificationModal");

    if (!modal) return;

    modal.style.display = "flex";
    window.updateNotificationLike();
};

window.closeNotification = function (event) {
    const modal = document.getElementById("notificationModal");

    if (!modal) return;

    if (!event || event.target === modal) {
        modal.style.display = "none";
    }
};

document.addEventListener("DOMContentLoaded", function () {
    window.updateNotificationLike();
});
