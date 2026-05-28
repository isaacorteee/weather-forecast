function ForecastCard({ item }) {
  return (
    <div className="min-w-[140px] flex-1 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-between text-white snap-center hover:bg-white/10 transition-all duration-300">
      <p className="text-xs font-medium tracking-wide text-white/60 uppercase">
        {new Date(item.dt_txt).toLocaleDateString("pt-BR", {
          weekday: "short",
        }).replace('.', '')}
      </p>

      <img
        className="w-16 h-16 drop-shadow-lg"
        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
        alt=""
      />

      <h3 className="text-2xl font-light">
        {Math.round(item.main.temp)}°
      </h3>
    </div>
  );
}

export default ForecastCard;