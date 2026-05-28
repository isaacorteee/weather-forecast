import { motion } from "framer-motion";

function WeatherCard({ weather }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="
backdrop-blur-[30px]
bg-gradient-to-br from-white/[0.12] to-white/[0.03]
border border-white/10
rounded-[40px]
p-10
text-white
shadow-[0_20px_80px_rgba(0,0,0,0.45)]
w-full
flex
flex-col
justify-between
min-h-[480px]
relative
overflow-hidden
group
"
    >
      {/* Brilho interno decorativo */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none group-hover:bg-white/15 transition-all duration-500" />

      <div className="flex justify-between items-start z-10">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight">
            {weather.name}
          </h2>
          <p className="text-white/60 text-lg capitalize font-light mt-1">
            {weather.weather[0].description}
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-white/20 blur-xl rounded-full" />
          <img
            className="w-20 h-20 relative z-10 drop-shadow-md animate-pulse"
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt={weather.weather[0].description}
          />
        </div>
      </div>

      <div className="mt-auto pt-8 z-10">
        <div className="flex items-start">
  <h1 className="text-6xl md:text-7xl font-extralight tracking-tighter leading-none text-white">
    {Math.round(weather.main.temp)}
  </h1>

  <span className="text-3xl md:text-4xl font-light mt-1 text-white/80">
    °
  </span>
</div>

        <div className="mt-4 flex gap-4 text-sm font-light text-white/70 border-t border-white/10 pt-4">
          <p>Sensação: <span className="font-medium text-white">{Math.round(weather.main.feels_like)}°</span></p>
          <p>Mín: <span className="font-medium text-white">{Math.round(weather.main.temp_min)}°</span></p>
          <p>Máx: <span className="font-medium text-white">{Math.round(weather.main.temp_max)}°</span></p>
        </div>
      </div>
    </motion.div>
  );
}

export default WeatherCard;