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
    genres: ["Sci‑Fi", "Mystery", "Thriller"],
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
  }
];

const genreRows = [
  { id: "trending", title: "Trending Now", filter: (a) => a.rating >= 8.7 },
  { id: "new", title: "New Releases", filter: (a) => a.year >= 2024 },
  { id: "action", title: "Action & Adventure", filter: (a) => a.genres.includes("Action") || a.genres.includes("Adventure") }
];

let currentMode = "anime";

// DOM Elements
const app = document.getElementById("app");
const modeSwitch = document.getElementById("mode-switch");
const labelAnime = document.getElementById("label-anime");
const labelManga = document.getElementById("label-manga");
const brandSubtitle = document.getElementById("brand-subtitle");
const catalogRows = document.getElementById("catalog-rows");

// Hero Elements
const heroTitle = document.getElementById("hero-title");
const heroTagline = document.getElementById("hero-tagline");
const heroBadge1 = document.getElementById("hero-badge-1");
const heroBadge2 = document.getElementById("hero-badge-2");
const heroBtnIcon = document.getElementById("hero-btn-icon");
const heroBtnText = document.getElementById("hero-btn-text");
const heroMeta = document.getElementById("hero-meta");
const continueTitle = document.getElementById("continue-title");
const continueSubtitle = document.getElementById("continue-subtitle");
const continueBtn = document.getElementById("continue-btn");
const footerTagline = document.getElementById("footer-tagline");

function accentToGrad(accent) {
  switch (accent) {
    case "cyan": return "linear-gradient(to bottom right, rgba(0, 229, 255, 0.3), rgba(0, 229, 255, 0.1), transparent)";
    case "violet": return "linear-gradient(to bottom right, rgba(168, 85, 247, 0.3), rgba(168, 85, 247, 0.1), transparent)";
    case "amber": return "linear-gradient(to bottom right, rgba(245, 158, 11, 0.25), rgba(245, 158, 11, 0.1), transparent)";
    default: return "linear-gradient(to bottom right, rgba(0, 229, 255, 0.3), rgba(0, 229, 255, 0.1), transparent)";
  }
}

function updateHero(heroItem) {
  if (!heroItem) return;
  
  heroTitle.textContent = heroItem.title;
  heroTagline.textContent = heroItem.tagline;
  
  const isAnime = currentMode === "anime";
  
  // Update Labels
  brandSubtitle.textContent = isAnime ? "Anime Streaming" : "Manga Reader";
  heroBadge1.textContent = isAnime ? "Ultra HD" : "High Res";
  heroBadge2.textContent = isAnime ? "Sub & Dub" : "Official Trans";
  heroBtnIcon.textContent = isAnime ? "▶" : "📖";
  heroBtnText.textContent = isAnime ? "Start watching" : "Start reading";
  
  const epsLabel = isAnime ? "eps" : "chaps";
  heroMeta.textContent = `★ ${heroItem.rating.toFixed(1)} • ${heroItem.year} • ${heroItem.episodes} ${epsLabel}`;
  
  continueTitle.textContent = isAnime ? "Continue watching" : "Continue reading";
  continueSubtitle.textContent = `${heroItem.title} • ${isAnime ? 'Episode 7' : 'Chapter 4'}`;
  continueBtn.textContent = isAnime ? "▶ Play" : "📖 Read";
  
  footerTagline.textContent = `Built for ${isAnime ? "anime" : "manga"} lovers.`;
}

function renderCatalog() {
  const filteredData = mockData.filter(item => item.type === currentMode);
  
  // Update Hero with first item
  updateHero(filteredData[0] || mockData[0]);
  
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
      <a href="#" class="row-link">See all</a>
    `;
    section.appendChild(header);
    
    const grid = document.createElement("div");
    grid.className = "grid";
    
    rowItems.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      
      const epsLabel = currentMode === "anime" ? "eps" : "chaps";
      const actionIcon = currentMode === "anime" ? "▶" : "📖";
      const actionText = currentMode === "anime" ? "Watch" : "Read";
      
      const genresHtml = item.genres.slice(0, 3).map(g => `<span class="genre-chip">${g}</span>`).join('');
      
      card.innerHTML = `
        <div class="card-image">
          <div class="card-image-bg" style="background: ${accentToGrad(item.accent)}"></div>
          <div class="card-badges">
            <span class="badge badge-secondary">${item.maturity}</span>
            <span class="badge badge-secondary">${item.episodes} ${epsLabel}</span>
            <span class="badge badge-secondary">★ ${item.rating.toFixed(1)}</span>
          </div>
        </div>
        <div class="card-content">
          <h3 class="card-title">${item.title}</h3>
          <p class="card-tagline">${item.tagline}</p>
          <div class="card-genres">
            ${genresHtml}
          </div>
          <div class="card-actions">
            <button class="btn btn-primary">
              <span>${actionIcon}</span> ${actionText}
            </button>
            <button class="btn btn-secondary">+</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
    
    section.appendChild(grid);
    catalogRows.appendChild(section);
  });
}

function handleModeSwitch() {
  const isManga = modeSwitch.checked;
  currentMode = isManga ? "manga" : "anime";
  
  if (isManga) {
    app.classList.remove("theme-anime");
    app.classList.add("theme-manga");
    labelManga.classList.add("active");
    labelAnime.classList.remove("active");
  } else {
    app.classList.add("theme-anime");
    app.classList.remove("theme-manga");
    labelAnime.classList.add("active");
    labelManga.classList.remove("active");
  }
  
  renderCatalog();
}

// Event Listeners
modeSwitch.addEventListener("change", handleModeSwitch);

// Initial Render
renderCatalog();