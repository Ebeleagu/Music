
import { usePlaylist } from "../hooks/usePlaylist";

const PlaylistInfo = () => {
  const { songs, formatTotalDuration } = usePlaylist();

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-6 shadow-lg">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-purple-100">
            Playlist Statistics
          </h2>
          <p className="text-white/80">
            Total Songs: <span className="font-medium">{songs.length}</span>
          </p>
          <p className="text-white/80">
            Total Duration:{" "}
            <span className="font-medium">{formatTotalDuration()}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlaylistInfo;
