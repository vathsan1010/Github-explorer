import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GitHubUser } from "../api/github";

type BookmarkStore = {
  bookmarks: GitHubUser[];
  addBookmark: (user: GitHubUser) => void;
  removeBookmark: (id: number) => void;
};

export const useBookmarkStore = create<BookmarkStore>()(
  persist(
    (set) => ({
      bookmarks: [],
      addBookmark: (user) =>
        set((state) => {
          if (state.bookmarks.some((b) => b.id === user.id)) {
            return { bookmarks: state.bookmarks };
          }

          return {
            bookmarks: [...state.bookmarks, user],
          };
        }),

      removeBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((user) => user.id !== id),
        })),
    }),
    { name: "bookmarks" },
  ),
);
