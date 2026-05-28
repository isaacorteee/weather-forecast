import { motion } from "framer-motion";

function WeatherCard({ weather }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] p-8 text-white shadow-2xl w-full max-w-md"
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">
            {weather.name}
          </h2>

          <p className="text-gray-300 capitalize">
            {weather.weather[0].description}
          </p>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt=""
        />
      </div>

      <div className="mt-10">
        <h1 className="text-7xl font-thin">
          {Math.round(weather.main.temp)}°
        </h1>

        <p className="mt-2 text-gray-300">
          Sensação térmica: {Math.round(weather.main.feels_like)}°
        </p>
      </div>
    </motion.div>
  );
}

export default WeatherCard;