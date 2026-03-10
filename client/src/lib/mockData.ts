import animeData from "./animeData.json";

export type Anime = {
  id: string;
  title: string;
  tagline: string;
  genres: string[];
  year: number;
  rating: number; // 0-10
  episodes: number; // For manga, this can be chapters
  type: "anime" | "manga";
  maturity: string;
  accent: "cyan" | "violet" | "amber";
};

export const animeCatalog: Anime[] = animeData as Anime[];

export const genreRows: Array<{ id: string; title: string; filter: (a: Anime) => boolean }> = [
  { id: "trending", title: "Trending Now", filter: (a) => a.rating >= 8.7 },
  { id: "new", title: "New Releases", filter: (a) => a.year >= 2024 },
  { id: "sci-fi", title: "Sci‑Fi & Mystery", filter: (a) => a.genres.includes("Sci‑Fi") || a.genres.includes("Mystery") || a.genres.includes("Cyberpunk") },
  { id: "comfort", title: "Comfort Watch", filter: (a) => a.genres.includes("Slice of Life") || a.genres.includes("Fantasy") },
];
