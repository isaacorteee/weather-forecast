function Favorites({ favorites, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap justify-center">
      {favorites.map((city, index) => (
        <button
          key={index}
          onClick={() => onSelect(city)}
          className="bg-white/5 backdrop-blur-md border border-white/5 px-4 py-1.5 rounded-full text-xs font-light text-white/80 hover:text-white hover:bg-white/15 hover:border-white/20 transition-all duration-300"
        >
          {city}
        </button>
      ))}
    </div>
  );
}

export default Favorites;