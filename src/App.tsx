import { useState } from "react";
import Header from "./Components/Header";
import SearchBar from "./Components/SearchBar";
import PlaylistInfo from "./Components/PlaylistInfo";
import SongList from "./Components/SongList";
import AudioControls from "./Components/AudioControls";
import AddSongForm from "./Components/AddSongForm";
import { usePlaylist } from "./hooks/usePlaylist";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [showAddSong, setShowAddSong] = useState(false);
  const { songs, favorites } = usePlaylist();

  return (
    <div className="min-h-screen gradient-background">
      <Header />

      <main className="container mx-auto max-w-4xl px-4 py-8 mb-24">
        <div className="flex justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className={`px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 ${
                showFavorites
                  ? "bg-pink-600 text-white"
                  : "bg-white/10 text-white/60 hover:bg-white/20"
              }`}
            >
              {showFavorites ? "Show All Songs" : "Show Favorites"}
            </button>
            <span className="text-white/60">
              {showFavorites
                ? `${favorites.length} favorites`
                : `${songs.length} songs`}
            </span>
          </div>

          <button
            onClick={() => setShowAddSong(true)}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 text-white 
                     transition-all duration-300 transform hover:scale-105
                     hover:shadow-xl hover:shadow-purple-500/25 font-medium"
          >
            + Add New Song
          </button>
        </div>

        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
        <PlaylistInfo />
        <div className="relative">
          <SongList searchTerm={searchTerm} showFavoritesOnly={showFavorites} />
        </div>
      </main>

      <AudioControls />
      {showAddSong && (
        <AddSongForm
          onClose={() => setShowAddSong(false)}
        />
      )}
    </div>
  );
}

export default App;
