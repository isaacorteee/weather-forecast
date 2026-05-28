import { useState } from "react";
import { FiSearch } from "react-icons/fi";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city);
    setCity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl backdrop-blur-xl bg-white/5 border border-white/10 rounded-full p-1 flex items-center shadow-2xl focus-within:border-white/30 focus-within:bg-white/10 transition-all duration-300 group"
    >
      <input
        type="text"
        placeholder="Buscar cidade..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 bg-transparent outline-none text-white px-5 py-2.5 placeholder:text-white/40 font-light text-base"
      />

      <button
        type="submit"
        className="bg-white/10 group-hover:bg-white/20 transition-all duration-300 p-3 rounded-full text-white shadow-lg flex items-center justify-center active:scale-95"
      >
        <FiSearch size={16} />
      </button>
    </form>
  );
}

export default SearchBar;