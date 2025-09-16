
import { FaPlay, FaPause, FaStepForward, FaStepBackward } from "react-icons/fa";
import { usePlaylist } from "../hooks/usePlaylist";

const AudioControls = () => {
  const { currentSong, isPlaying, songs, togglePlay, setCurrentSong } =
    usePlaylist();

  const handleNext = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex((song: { id: any; }) => song.id === currentSong.id);
    const nextSong = songs[currentIndex + 1] || songs[0];
    setCurrentSong(nextSong);
  };

  const handlePrevious = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex((song: { id: any; }) => song.id === currentSong.id);
    const previousSong = songs[currentIndex - 1] || songs[songs.length - 1];
    setCurrentSong(previousSong);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-900 to-pink-900 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            {currentSong && (
              <div className="text-white truncate">
                <p className="font-medium">{currentSong.title}</p>
                <p className="text-sm text-white/60">{currentSong.artist}</p>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-6">
            <button
              onClick={handlePrevious}
              className="text-white/60 hover:text-white transition-colors"
              disabled={!currentSong}
            >
              <FaStepBackward size={20} />
            </button>

            <button
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center rounded-full
                       bg-white text-purple-600 hover:bg-purple-100 transition-colors"
              disabled={!currentSong}
            >
              {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
            </button>

            <button
              onClick={handleNext}
              className="text-white/60 hover:text-white transition-colors"
              disabled={!currentSong}
            >
              <FaStepForward size={20} />
            </button>
          </div>

          <div className="flex-1"></div>
        </div>
      </div>
    </div>
  );
};

export default AudioControls;
