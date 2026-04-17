import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useRatingStore = create(persist((set) => ({
    selected: null,

    select: (rating) => set({selected: rating})
})))