// Kategori tipleri [cite: 725, 726]
export type Category =
  | "frontend"
  | "fullstack"
  | "backend"; // [cite: 727, 728, 729]

// Siralama secenekleri [cite: 730]
export type SortField = "year" | "title"; // [cite: 731]
export type SortOrder = "asc" | "desc"; // [cite: 732]

// Proje veri modeli [cite: 735, 737]
export interface Project {
  readonly id: number; // [cite: 739]
  title: string; // [cite: 741]
  description: string; // [cite: 743]
  tech: string[]; // [cite: 745]
  year: number; // [cite: 747]
  category: Category; // [cite: 749]
  featured: boolean; // [cite: 750]
  image: string; // [cite: 752]
  demoUrl?: string; // [cite: 754]
  sourceUrl?: string; // [cite: 756]
} // [cite: 758]

// Filtre durumu [cite: 761, 763]
export interface FilterState {
  search: string; // [cite: 767]
  category: Category | "all"; // [cite: 771]
  sortField: SortField; // [cite: 772]
  sortOrder: SortOrder; // [cite: 773]
} // [cite: 775]
