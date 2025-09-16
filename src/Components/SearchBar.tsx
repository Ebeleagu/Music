
import { FaSearch } from "react-icons/fa";

interface SearchBarProps {
  searchTerm: string;
  onSearch: (term: string) => void;
}

const SearchBar = ({ searchTerm, onSearch }: SearchBarProps) => {
  return (
    <div className="relative w-full max-w-md mx-auto mb-8">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search songs or artists..."
        className="w-full px-4 py-2 pl-10 rounded-full border-2 border-purple-300 
                 focus:border-purple-500 focus:outline-none shadow-sm"
      />
      <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400" />
    </div>
  );
};

export default SearchBar;
