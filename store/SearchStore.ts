import { create } from "zustand";
import type { SearchState } from "@/interface";

// interface SearchState {
//   search: string;
//   page: number;
//   setSearch: (value: string) => void;
//   setPage: (page: number) => void;
// }

export const useSearchStore = create<SearchState>((set) => ({
  search: "",
  page: 1,

  setSearch: (value) =>
    set({
      search: value,
      page: 1,
    }),

  setPage: (page) => set({ page }),
}));
