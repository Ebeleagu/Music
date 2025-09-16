import { usePlaylist } from "../hooks/usePlaylist";
import type { Song } from "../types";
import SongItem from "./SongItem";
import { useEffect } from "react";

interface SongListProps {
  searchTerm: string;
  showFavoritesOnly: boolean;
}

const SongList = ({ searchTerm, showFavoritesOnly }: SongListProps) => {
  const {
    songs,
    favorites,
    toggleFavorite,
    removeSong,
    moveSong,
    setCurrentSong,
    currentSong,
    isPlaying,
  } = usePlaylist();

  // Load songs from localStorage on component mount
  useEffect(() => {
    const savedSongs = localStorage.getItem("playlist");
    if (savedSongs) {
      // Update your store with saved songs
    }
  }, []);

  // Save songs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("playlist", JSON.stringify(songs));
  }, [songs]);

  const displayList = showFavoritesOnly ? favorites : songs;

  const filteredSongs = displayList.filter(
    (song) =>
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePlay = (song: Song) => {
    setCurrentSong(song);
  };

  if (filteredSongs.length === 0) {
    return (
      <div className="text-center py-10 text-white/60">
        {searchTerm
          ? "No songs found matching your search"
          : showFavoritesOnly
          ? "No favorite songs yet"
          : "Your playlist is empty"}
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-[fadeIn_0.3s_ease-out] min-h-screen overflow-y-auto">
      {filteredSongs.map((song, index) => (
        <div
          key={song.id}
          className="animate-[slideIn_0.3s_ease-out]"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <SongItem
            song={song}
            isPlaying={currentSong?.id === song.id && isPlaying}
            onPlay={() => handlePlay(song)}
            onRemove={() => removeSong(song.id)}
            onToggleFavorite={() => toggleFavorite(song.id)}
            onMove={(direction) => moveSong(song.id, direction)}
            showFavoriteButton={true}
          />
        </div>
      ))}
    </div>
  );
};

export default SongList;
