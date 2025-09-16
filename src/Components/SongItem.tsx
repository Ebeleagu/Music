import {
  FaHeart,
  FaArrowUp,
  FaArrowDown,
  FaTrash,
  FaPlay,
  FaPause,
} from "react-icons/fa";
import type { Song } from "../types";

interface SongItemProps {
  song: Song;
  isPlaying: boolean;
  onPlay: () => void;
  onRemove: () => void;
  onToggleFavorite: () => void;
  onMove: (direction: "up" | "down") => void;
  showFavoriteButton: boolean;
}

const SongItem = ({
  song,
  isPlaying,
  onPlay,
  onRemove,
  onToggleFavorite,
  onMove,
  showFavoriteButton,
}: SongItemProps) => {
  return (
    <div
      className="bg-white/5 backdrop-blur-sm rounded-lg p-4 mb-3 shadow-lg 
                    hover:bg-white/10 transition-all group"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onPlay}
            className="p-2 rounded-full bg-purple-500 hover:bg-purple-600 
                     transition-colors text-white"
          >
            {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} />}
          </button>

          <div>
            <h3 className="text-white font-medium">{song.title}</h3>
            <p className="text-white/60 text-sm">{song.artist}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-white/60">{song.duration}</span>

          <div className="flex space-x-2">
            <button
              onClick={() => onMove("up")}
              className="p-2 text-white/60 hover:text-purple-400 transition-colors"
            >
              <FaArrowUp size={14} />
            </button>
            <button
              onClick={() => onMove("down")}
              className="p-2 text-white/60 hover:text-purple-400 transition-colors"
            >
              <FaArrowDown size={14} />
            </button>
            {showFavoriteButton && (
              <button
                onClick={() => onToggleFavorite()}
                className={`p-2 transition-colors ${
                  song.isFavorite
                    ? "text-red-500"
                    : "text-white/60 hover:text-red-500"
                }`}
              >
                <FaHeart size={14} />
              </button>
            )}
            <button
              onClick={() => onRemove()}
              className="p-2 text-white/60 hover:text-red-500 transition-colors"
            >
              <FaTrash size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongItem;
