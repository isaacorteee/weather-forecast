function ForecastCard({ item }) {
  return (
    <div className="min-w-[140px] backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-5 text-white">
      <p>
        {new Date(item.dt_txt).toLocaleDateString("pt-BR", {
          weekday: "short",
        })}
      </p>

      <img
        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
      />

      <h3 className="text-2xl">
        {Math.round(item.main.temp)}°
      </h3>
    </div>
  );
}

export default ForecastCard;