export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
  isFavorite: boolean;
}

export type PlaylistStore = {
  songs: Song[];
  favorites: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  addSong: (song: Omit<Song, "id" | "isFavorite">) => void;
  removeSong: (id: string) => void;
  toggleFavorite: (id: string) => void;
  moveSong: (id: string, direction: "up" | "down") => void;
  setCurrentSong: (song: Song) => void;
  togglePlay: () => void;
};
