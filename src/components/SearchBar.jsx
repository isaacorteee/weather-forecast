import { useState } from "react";
import { FiSearch } from "react-icons/fi";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city) return;

    onSearch(city);
    setCity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-2 flex items-center shadow-2xl"
    >
      <input
        type="text"
        placeholder="Buscar cidade..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 bg-transparent outline-none text-white px-4 py-3 placeholder:text-gray-300"
      />

      <button
        className="bg-white/20 hover:bg-white/30 transition p-3 rounded-2xl text-white"
      >
        <FiSearch size={20} />
      </button>
    </form>
  );
}

export default SearchBar;