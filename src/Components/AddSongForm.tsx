import React, { useState } from "react";
import { usePlaylist } from "../hooks/usePlaylist";

interface AddSongFormProps {
  onClose: () => void;
  className?: string;
}

const AddSongForm = ({ onClose, className = "" }: AddSongFormProps) => {
  const { addSong } = usePlaylist();
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    duration: "",
  });
  const [error, setError] = useState("");

  const validateDuration = (duration: string) => {
    const pattern = /^([0-9]|[1-5][0-9]):[0-5][0-9]$/;
    return pattern.test(duration);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.title || !formData.artist || !formData.duration) {
      setError("All fields are required");
      return;
    }

    if (!validateDuration(formData.duration)) {
      setError("Duration must be in format MM:SS (e.g., 3:45)");
      return;
    }

    addSong(formData);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 ${className}`}
    >
      <div
        className="bg-gradient-to-br from-[#2A2F4F] to-[#917FB3] p-6 rounded-xl shadow-xl w-full max-w-md
                 transform transition-all duration-300 animate-[slideIn_0.3s_ease-out]"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Add New Song</h2>
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-100 px-4 py-2 rounded-lg mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Song Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 
                       text-white placeholder-white/50 focus:outline-none focus:border-pink-500
                       transition-all duration-300"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Artist"
              value={formData.artist}
              onChange={(e) =>
                setFormData({ ...formData, artist: e.target.value })
              }
              className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 
                       text-white placeholder-white/50 focus:outline-none focus:border-pink-500
                       transition-all duration-300"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Duration (e.g., 3:45)"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 
                       text-white placeholder-white/50 focus:outline-none focus:border-pink-500
                       transition-all duration-300"
            />
          </div>
          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-pink-600 to-purple-600
                       text-white transition-all duration-300 transform hover:scale-105
                       hover:shadow-lg hover:shadow-purple-500/25"
            >
              Add Song
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 
                       text-white transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSongForm;
