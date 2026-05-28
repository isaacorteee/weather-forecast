function Favorites({ favorites, onSelect }) {
  return (
    <div className="flex gap-3 flex-wrap">
      {favorites.map((city, index) => (
        <button
          key={index}
          onClick={() => onSelect(city)}
          className="bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl text-white hover:bg-white/20 transition"
        >
          {city}
        </button>
      ))}
    </div>
  );
}

export default Favorites;