import { usePlaylistStore } from "../Store/playlistStore";

export const usePlaylist = () => {
  const {
    songs,
    favorites,
    currentSong,
    isPlaying,
    addSong,
    removeSong,
    toggleFavorite,
    moveSong,
    setCurrentSong,
    togglePlay,
  } = usePlaylistStore();

  const getTotalDuration = () => {
    return songs.reduce((total, song) => {
      const [minutes, seconds] = song.duration.split(":").map(Number);
      return total + minutes * 60 + seconds;
    }, 0);
  };

  const formatTotalDuration = () => {
    const totalSeconds = getTotalDuration();
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return hours > 0
      ? `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
          .toString()
          .padStart(2, "0")}`
      : `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return {
    songs,
    favorites,
    currentSong,
    isPlaying,
    addSong,
    removeSong,
    toggleFavorite,
    moveSong,
    setCurrentSong,
    togglePlay,
    getTotalDuration,
    formatTotalDuration,
  };
};
