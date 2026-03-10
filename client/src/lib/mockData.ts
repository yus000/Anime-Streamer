export type Anime = {
  id: string;
  title: string;
  tagline: string;
  genres: string[];
  year: number;
  rating: number; // 0-10
  episodes: number; // For manga, this can be chapters
  type: "anime" | "manga";
  maturity: "PG-13" | "TV-14" | "TV-MA";
  accent: "cyan" | "violet" | "amber";
};

export const animeCatalog: Anime[] = [
  {
    id: "crimson-arc",
    title: "Crimson Arc",
    tagline: "A courier outruns a war that follows her shadow.",
    genres: ["Action", "Fantasy", "Adventure"],
    year: 2025,
    rating: 8.7,
    episodes: 12,
    type: "anime",
    maturity: "TV-14",
    accent: "cyan",
  },
  {
    id: "neon-shrine",
    title: "Neon Shrine",
    tagline: "Cyber rituals. Old gods. New streets.",
    genres: ["Sci‑Fi", "Mystery", "Thriller"],
    year: 2024,
    rating: 9.1,
    episodes: 24,
    type: "anime",
    maturity: "TV-MA",
    accent: "violet",
  },
  {
    id: "skyletter",
    title: "Skyletter Academy",
    tagline: "Every spell is a message you must deliver.",
    genres: ["School", "Fantasy", "Slice of Life"],
    year: 2023,
    rating: 8.3,
    episodes: 13,
    type: "anime",
    maturity: "PG-13",
    accent: "amber",
  },
  {
    id: "midnight-bento",
    title: "Midnight Bento",
    tagline: "A tiny diner where grief and joy share a table.",
    genres: ["Drama", "Slice of Life"],
    year: 2022,
    rating: 8.9,
    episodes: 10,
    type: "anime",
    maturity: "PG-13",
    accent: "amber",
  },
  {
    id: "iron-sakura",
    title: "Iron Sakura",
    tagline: "Mechs bloom where honor breaks.",
    genres: ["Mecha", "Action", "Romance"],
    year: 2025,
    rating: 8.5,
    episodes: 26,
    type: "anime",
    maturity: "TV-14",
    accent: "violet",
  },
  {
    id: "ghostline-operator",
    title: "Ghostline Operator",
    tagline: "He hears what the dead won’t stop saying.",
    genres: ["Horror", "Mystery"],
    year: 2021,
    rating: 8.1,
    episodes: 12,
    type: "anime",
    maturity: "TV-MA",
    accent: "cyan",
  },
  // Manga Entries
  {
    id: "ink-drifter",
    title: "Ink Drifter",
    tagline: "A manga artist's drawings come to life to haunt him.",
    genres: ["Horror", "Psychological"],
    year: 2024,
    rating: 9.2,
    episodes: 45, // Chapters
    type: "manga",
    maturity: "TV-MA",
    accent: "violet",
  },
  {
    id: "solar-knight",
    title: "Solar Knight",
    tagline: "Protecting the last sun from the eternal eclipse.",
    genres: ["Action", "Fantasy"],
    year: 2023,
    rating: 8.8,
    episodes: 120,
    type: "manga",
    maturity: "TV-14",
    accent: "amber",
  },
  {
    id: "silence-protocol",
    title: "Silence Protocol",
    tagline: "In a world without sound, she speaks through code.",
    genres: ["Sci-Fi", "Drama"],
    year: 2025,
    rating: 8.5,
    episodes: 18,
    type: "manga",
    maturity: "PG-13",
    accent: "cyan",
  },
];

export const genreRows: Array<{ id: string; title: string; filter: (a: Anime) => boolean }> = [
  { id: "trending", title: "Trending Now", filter: (a) => a.rating >= 8.7 },
  { id: "new", title: "New Releases", filter: (a) => a.year >= 2024 },
  { id: "sci-fi", title: "Sci‑Fi & Mystery", filter: (a) => a.genres.includes("Sci‑Fi") || a.genres.includes("Mystery") },
  { id: "comfort", title: "Comfort Watch", filter: (a) => a.genres.includes("Slice of Life") },
];
