import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { PlaylistStore } from "../types";

export const usePlaylistStore = create(
  persist<PlaylistStore>(
    (set) => ({
      songs: [],
      favorites: [],
      currentSong: null,
      isPlaying: false,

      addSong: (songData) =>
        set((state) => {
          const newSong = {
            ...songData,
            id: uuidv4(),
            isFavorite: false,
          };
          return {
            songs: [...state.songs, newSong],
          };
        }),

      removeSong: (id) =>
        set((state) => {
          const updatedSongs = state.songs.filter((song) => song.id !== id);
          const updatedFavorites = state.favorites.filter(
            (song) => song.id !== id
          );
          return {
            songs: updatedSongs,
            favorites: updatedFavorites,
            currentSong:
              state.currentSong?.id === id ? null : state.currentSong,
          };
        }),

      toggleFavorite: (id) =>
        set((state) => {
          const updatedSongs = state.songs.map((song) =>
            song.id === id ? { ...song, isFavorite: !song.isFavorite } : song
          );

          return {
            songs: updatedSongs,
            favorites: updatedSongs.filter((song) => song.isFavorite),
            currentSong:
              state.currentSong?.id === id
                ? {
                    ...state.currentSong,
                    isFavorite: !state.currentSong.isFavorite,
                  }
                : state.currentSong,
          };
        }),

      moveSong: (id, direction) =>
        set((state) => {
          const list =
            state.favorites.length > 0 ? state.favorites : state.songs;
          const index = list.findIndex((song) => song.id === id);

          if (
            (direction === "up" && index === 0) ||
            (direction === "down" && index === list.length - 1)
          ) {
            return state;
          }

          const newList = [...list];
          const newIndex = direction === "up" ? index - 1 : index + 1;
          [newList[index], newList[newIndex]] = [
            newList[newIndex],
            newList[index],
          ];

          return state.favorites.length > 0
            ? { favorites: newList }
            : { songs: newList };
        }),

      setCurrentSong: (song) => set({ currentSong: song }),
      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    }),
    {
      name: "playlist-storage", // unique name for localStorage
      skipHydration: true, // prevents hydration issues
    }
  )
);
