const mockData = [
  {
    id: "neon-shrine",
    title: "Neon Shrine",
    type: "anime",
    tagline: "Cyber rituals. Old gods. New streets.",
    rating: 9.1,
    year: 2024,
    episodes: 24,
    maturity: "TV-MA",
    accent: "violet",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    image: "/images/neon-shrine.jpg",
  },
  {
    id: "crimson-arc",
    title: "Crimson Arc",
    type: "anime",
    tagline: "A courier outruns a war that follows her shadow.",
    rating: 8.7,
    year: 2025,
    episodes: 12,
    maturity: "TV-14",
    accent: "cyan",
    genres: ["Action", "Fantasy", "Adventure"],
    image: "/images/crimson-arc.jpg",
  },
  {
    id: "midnight-bento",
    title: "Midnight Bento",
    type: "anime",
    tagline: "A tiny diner where grief and joy share a table.",
    rating: 8.9,
    year: 2022,
    episodes: 10,
    maturity: "PG-13",
    accent: "amber",
    genres: ["Drama", "Slice of Life"],
    image: "/images/midnight-bento.jpg",
  },
  {
    id: "iron-sakura",
    title: "Iron Sakura",
    type: "anime",
    tagline: "Mechs bloom where honor breaks.",
    rating: 8.5,
    year: 2025,
    episodes: 26,
    maturity: "TV-14",
    accent: "violet",
    genres: ["Mecha", "Action", "Romance"],
    image: "/images/iron-sakura.jpg",
  },
  {
    id: "ink-drifter",
    title: "Ink Drifter",
    type: "manga",
    tagline: "A manga artist's drawings come to life to haunt him.",
    rating: 9.2,
    year: 2024,
    episodes: 45,
    maturity: "TV-MA",
    accent: "violet",
    genres: ["Horror", "Psychological"],
    image: "/images/ink-drifter.jpg",
  },
  {
    id: "solar-knight",
    title: "Solar Knight",
    type: "manga",
    tagline: "Protecting the last sun from the eternal eclipse.",
    rating: 8.8,
    year: 2023,
    episodes: 120,
    maturity: "TV-14",
    accent: "amber",
    genres: ["Action", "Fantasy"],
    image: "/images/solar-knight.jpg",
  },
  {
    id: "silence-protocol",
    title: "Silence Protocol",
    type: "manga",
    tagline: "In a world without sound, she speaks through code.",
    rating: 8.5,
    year: 2025,
    episodes: 18,
    maturity: "PG-13",
    accent: "cyan",
    genres: ["Sci-Fi", "Drama"],
    image: "/images/silence-protocol.jpg",
  }
];

const genreRows = [
  { id: "trending", title: "Trending Now", filter: (a) => a.rating >= 8.7 },
  { id: "new", title: "New Releases", filter: (a) => a.year >= 2024 },
  { id: "action", title: "Action & Adventure", filter: (a) => a.genres.includes("Action") || a.genres.includes("Adventure") }
];

// Initialize mode from localStorage
let currentMode = localStorage.getItem("aniflix_mode") || "anime";

// DOM Elements
const app = document.getElementById("app");
const modeSwitch = document.getElementById("mode-switch");
const labelAnime = document.getElementById("label-anime");
const labelManga = document.getElementById("label-manga");
const brandSubtitle = document.getElementById("brand-subtitle");
const catalogRows = document.getElementById("catalog-rows");
const footerTagline = document.getElementById("footer-tagline");

// Sync initial switch state
if (modeSwitch) {
  modeSwitch.checked = currentMode === "manga";
}

function accentToGrad(accent) {
  switch (accent) {
    case "cyan": return "linear-gradient(to bottom right, rgba(0, 229, 255, 0.3), rgba(0, 229, 255, 0.1), transparent)";
    case "violet": return "linear-gradient(to bottom right, rgba(168, 85, 247, 0.3), rgba(168, 85, 247, 0.1), transparent)";
    case "amber": return "linear-gradient(to bottom right, rgba(245, 158, 11, 0.25), rgba(245, 158, 11, 0.1), transparent)";
    default: return "linear-gradient(to bottom right, rgba(0, 229, 255, 0.3), rgba(0, 229, 255, 0.1), transparent)";
  }
}

// Generate Card HTML
function createCardHtml(item) {
  const epsLabel = currentMode === "anime" ? "eps" : "chaps";
  const actionIcon = currentMode === "anime" ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>` : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
  const actionText = currentMode === "anime" ? "Watch" : "Read";
  
  const genresHtml = item.genres.slice(0, 3).map(g => `<span class="genre-chip">${g}</span>`).join('');
  
  return `
    <div class="card-image">
      <div class="card-image-bg" style="background: ${accentToGrad(item.accent)}"></div>
      <img src="${item.image}" alt="${item.title}" class="card-image-img" onerror="this.style.display='none'">
      <div class="card-badges">
        <span class="badge badge-secondary">${item.maturity}</span>
        <span class="badge badge-secondary">${item.episodes} ${epsLabel}</span>
        <span class="badge badge-secondary">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="color: #fbbf24; margin-right: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${item.rating.toFixed(1)}
        </span>
      </div>
    </div>
    <div class="card-content">
      <h3 class="card-title">${item.title}</h3>
      <p class="card-tagline">${item.tagline}</p>
      <div class="card-genres">
        ${genresHtml}
      </div>
      <div class="card-actions">
        <a href="/watch.html?id=${item.id}" class="btn btn-primary" style="flex: 1;">
          ${actionIcon} ${actionText}
        </a>
        <button class="btn btn-secondary watch-later-btn" onclick="toggleWatchLater(this)" title="Add to List">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="add-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon" style="display: none; color: #22c55e;"><polyline points="20 6 9 17 4 12"/></svg>
        </button>
      </div>
    </div>
  `;
}

window.toggleWatchLater = function(btn) {
  const addIcon = btn.querySelector('.add-icon');
  const checkIcon = btn.querySelector('.check-icon');
  
  if (addIcon.style.display !== 'none') {
    addIcon.style.display = 'none';
    checkIcon.style.display = 'block';
    btn.style.borderColor = 'rgba(34, 197, 94, 0.5)';
    btn.style.backgroundColor = 'rgba(34, 197, 94, 0.1)';
    showToast("Added to your list!");
  } else {
    addIcon.style.display = 'block';
    checkIcon.style.display = 'none';
    btn.style.borderColor = '';
    btn.style.backgroundColor = '';
    showToast("Removed from your list.");
  }
};

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.className = "toast show";
  
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}

// ---- HOME PAGE LOGIC ----
function renderHome() {
  if (!catalogRows) return; // Not on home page
  
  const filteredData = mockData.filter(item => item.type === currentMode);
  const heroItem = filteredData[0] || mockData[0];
  
  // Update Hero
  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    heroTitle.textContent = heroItem.title;
    document.getElementById("hero-tagline").textContent = heroItem.tagline;
    
    const isAnime = currentMode === "anime";
    
    // Add real SVGs for icons in Hero
    const playSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
    const bookSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    
    document.getElementById("hero-badge-1").textContent = isAnime ? "Ultra HD" : "High Res";
    document.getElementById("hero-badge-2").textContent = isAnime ? "Sub & Dub" : "Official Trans";
    document.getElementById("hero-btn-icon").innerHTML = isAnime ? playSvg : bookSvg;
    document.getElementById("hero-btn-text").textContent = isAnime ? "Start watching" : "Start reading";
    
    const epsLabel = isAnime ? "eps" : "chaps";
    document.getElementById("hero-meta").innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="color: #fbbf24; margin-right: 4px; display: inline-block; vertical-align: text-bottom;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      ${heroItem.rating.toFixed(1)} • ${heroItem.year} • ${heroItem.episodes} ${epsLabel}
    `;
    
    document.getElementById("continue-title").textContent = isAnime ? "Continue watching" : "Continue reading";
    document.getElementById("continue-subtitle").textContent = `${heroItem.title} • ${isAnime ? 'Episode 7' : 'Chapter 4'}`;
    document.getElementById("continue-btn").innerHTML = (isAnime ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;"><polygon points="5 3 19 12 5 21 5 3"/></svg> Play` : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg> Read`);
    
    // Update Hero Poster Image
    const heroPosterImg = document.getElementById("hero-poster-img");
    if (heroPosterImg) {
      heroPosterImg.src = heroItem.image;
      heroPosterImg.alt = heroItem.title;
    }
    
    // Update Hero Button Link
    const heroBtn = document.querySelector("#hero-section .btn-primary.btn-large");
    if (heroBtn) {
      heroBtn.onclick = () => window.location.href = `/watch.html?id=${heroItem.id}`;
    }
  }
  
  // Render Rows
  catalogRows.innerHTML = '';
  genreRows.forEach(row => {
    const rowItems = filteredData.filter(row.filter);
    if (rowItems.length === 0) return;
    
    const section = document.createElement("section");
    section.className = "catalog-row";
    section.style.marginTop = "2rem";
    
    const header = document.createElement("div");
    header.className = "row-header";
    header.innerHTML = `
      <h2 class="row-title">${row.title}</h2>
      <a href="/browse.html" class="row-link">See all</a>
    `;
    section.appendChild(header);
    
    const grid = document.createElement("div");
    grid.className = "grid";
    
    rowItems.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = createCardHtml(item);
      grid.appendChild(card);
    });
    
    section.appendChild(grid);
    catalogRows.appendChild(section);
  });
}

// ---- BROWSE PAGE LOGIC ----
function renderBrowse() {
  const browseGrid = document.getElementById("browse-grid");
  if (!browseGrid) return; // Not on browse page
  
  const filteredData = mockData.filter(item => item.type === currentMode);
  
  document.getElementById("results-count").textContent = `${filteredData.length} title${filteredData.length === 1 ? '' : 's'}`;
  
  browseGrid.innerHTML = '';
  filteredData.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = createCardHtml(item);
    browseGrid.appendChild(card);
  });
}

// ---- WATCH PAGE LOGIC ----
function renderWatch() {
  const playerContainer = document.getElementById("player-container");
  if (!playerContainer) return; // Not on watch page
  
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id') || (currentMode === "anime" ? "neon-shrine" : "ink-drifter");
  
  const item = mockData.find(d => d.id === id) || mockData[0];
  const isAnime = item.type === "anime";
  
  // Update mode to match item if accessed directly
  if (item.type !== currentMode && modeSwitch) {
    currentMode = item.type;
    modeSwitch.checked = currentMode === "manga";
    applyTheme();
  }
  
  document.getElementById("watch-title-crumb").textContent = item.title;
  document.getElementById("watch-title").textContent = item.title;
  document.getElementById("watch-tagline").textContent = item.tagline;
  document.getElementById("watch-maturity").textContent = item.maturity;
  document.getElementById("watch-year").textContent = item.year;
  document.getElementById("watch-eps").textContent = `${item.episodes} ${isAnime ? 'eps' : 'chaps'}`;
  
  const genresContainer = document.getElementById("watch-genres");
  if (genresContainer) {
    genresContainer.innerHTML = item.genres.map(g => `<span class="genre-chip">${g}</span>`).join('');
  }
  
  // Render Player/Reader
  if (isAnime) {
    playerContainer.innerHTML = `
      <div class="player-mock">
        <div class="player-mock-icon">▶</div>
        <div>Video Player Mockup</div>
      </div>
      <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); padding: 1rem;">
        <h3 style="color: white; font-weight: 600;">Episode 1</h3>
      </div>
    `;
    
    // Show live chat
    const chatCard = document.getElementById("chat-card");
    if(chatCard) chatCard.style.display = "flex";
  } else {
    playerContainer.style.background = "transparent";
    playerContainer.style.display = "block";
    playerContainer.innerHTML = `
      <div class="reader-container">
        <div class="reader-page"></div>
        <div class="reader-page"></div>
        <div style="text-align: center; color: var(--muted); padding: 1rem;">End of Chapter Preview</div>
      </div>
    `;
    
    // Hide live chat
    const chatCard = document.getElementById("chat-card");
    if(chatCard) chatCard.style.display = "none";
  }
  
  // Render Episodes
  const epList = document.getElementById("episode-list");
  const epTitle = document.getElementById("episode-list-title");
  if (epList && epTitle) {
    epTitle.textContent = isAnime ? "Episodes" : "Chapters";
    epList.innerHTML = '';
    
    const count = Math.min(10, item.episodes);
    for(let i=1; i<=count; i++) {
      const btn = document.createElement("button");
      btn.className = `episode-btn ${i === 1 ? 'active' : ''}`;
      btn.innerHTML = `
        <span style="font-weight: 500; font-size: 0.875rem;">${isAnime ? 'Episode' : 'Chapter'} ${i}</span>
        <span style="font-size: 0.75rem; color: var(--muted);">${isAnime ? '24m' : '20 pages'}</span>
      `;
      epList.appendChild(btn);
    }
  }
}

// ---- ACCOUNT PAGE LOGIC ----
function renderAccount() {
  const carousel = document.getElementById("watch-later-carousel");
  if (!carousel) return; // Not on account page

  // Display top 4 items as "Watch Later" mock data
  const filteredData = mockData.filter(item => item.type === currentMode);
  const watchLaterItems = filteredData.slice(0, 4);

  carousel.innerHTML = '';
  if (watchLaterItems.length === 0) {
    carousel.innerHTML = `<div style="color: var(--muted); padding: 2rem 0;">Your Watch Later list is empty for ${currentMode === 'anime' ? 'Anime' : 'Manga'}.</div>`;
    return;
  }

  watchLaterItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    
    // We update the card html specifically for the account page to show the checkmark by default
    const epsLabel = currentMode === "anime" ? "eps" : "chaps";
    const actionIcon = currentMode === "anime" ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>` : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const actionText = currentMode === "anime" ? "Watch" : "Read";
    const genresHtml = item.genres.slice(0, 3).map(g => `<span class="genre-chip">${g}</span>`).join('');

    card.innerHTML = `
      <div class="card-image">
        <div class="card-image-bg" style="background: ${accentToGrad(item.accent)}"></div>
        <img src="${item.image}" alt="${item.title}" class="card-image-img" onerror="this.style.display='none'">
        <div class="card-badges">
          <span class="badge badge-secondary">${item.maturity}</span>
          <span class="badge badge-secondary">${item.episodes} ${epsLabel}</span>
          <span class="badge badge-secondary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="color: #fbbf24; margin-right: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ${item.rating.toFixed(1)}
          </span>
        </div>
      </div>
      <div class="card-content">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-tagline">${item.tagline}</p>
        <div class="card-genres">
          ${genresHtml}
        </div>
        <div class="card-actions">
          <a href="/watch.html?id=${item.id}" class="btn btn-primary" style="flex: 1;">
            ${actionIcon} ${actionText}
          </a>
          <button class="btn btn-secondary watch-later-btn" onclick="toggleWatchLater(this)" title="Remove from List" style="border-color: rgba(34, 197, 94, 0.5); background-color: rgba(34, 197, 94, 0.1);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="add-icon" style="display: none;"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon" style="display: block; color: #22c55e;"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </div>
      </div>
    `;
    carousel.appendChild(card);
  });
}

// ---- GENERAL APP LOGIC ----

function applyTheme() {
  const isManga = currentMode === "manga";
  
  if (isManga) {
    app.classList.remove("theme-anime");
    app.classList.add("theme-manga");
    if(labelManga) labelManga.classList.add("active");
    if(labelAnime) labelAnime.classList.remove("active");
  } else {
    app.classList.add("theme-anime");
    app.classList.remove("theme-manga");
    if(labelAnime) labelAnime.classList.add("active");
    if(labelManga) labelManga.classList.remove("active");
  }
  
  if(brandSubtitle) {
    brandSubtitle.textContent = isManga ? "Manga Reader" : "Anime Streaming";
  }
  if(footerTagline) {
    footerTagline.textContent = `Built for ${isManga ? "manga" : "anime"} lovers.`;
  }
}

function handleModeSwitch() {
  if(!modeSwitch) return;
  const isManga = modeSwitch.checked;
  currentMode = isManga ? "manga" : "anime";
  localStorage.setItem("aniflix_mode", currentMode);
  
  applyTheme();
  
  // Re-render current page
  renderHome();
  renderBrowse();
  renderAccount();
  // Don't re-render watch page on toggle as it usually forces a redirect or breaks the currently viewed item.
  // We'll let the user navigate manually or we could redirect them to browse.
  if (document.getElementById("player-container")) {
    window.location.href = "/browse.html";
  }
}

// Event Listeners
if (modeSwitch) {
  modeSwitch.addEventListener("change", handleModeSwitch);
}

// Initialize App
applyTheme();
renderHome();
renderBrowse();
renderWatch();
renderAccount();