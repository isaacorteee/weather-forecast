import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";
import InfoCard from "../components/InfoCard";
import Loading from "../components/Loading";
import Favorites from "../components/Favorites";
import WeatherEffects from "../components/WeatherEffects";
import { FiCloudRain, FiWind, FiDroplet, FiActivity } from "react-icons/fi";

import {
  getForecastByCity,
  getWeatherByCity,
  getWeatherByCoords,
} from "../services/weatherApi";
import { getBackground } from "../utils/background";

function Home() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState(["Campinas", "São Paulo", "Rio de Janeiro"]);

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError("");
      const weatherData = await getWeatherByCity(city);
      const forecastData = await getForecastByCity(city);

      setWeather(weatherData);
      const dailyForecast = forecastData.list.filter((_, index) => index % 8 === 0).slice(0, 5);
      setForecast(dailyForecast);
    } catch {
      setError("Cidade não encontrada.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const data = await getWeatherByCoords(position.coords.latitude, position.coords.longitude);
            fetchWeather(data.name);
          } catch { fetchWeather("São Paulo"); }
        },
        () => fetchWeather("São Paulo")
      );
    } else {
      fetchWeather("São Paulo");
    }
  }, []);

  // Define a cor do Sol / Brilho do topo esquerdo baseado no clima
  const getSunOrbColor = (condition) => {
    if (condition === "Clear") return "from-amber-400/40 via-orange-500/10 to-transparent";
    if (condition === "Clouds") return "from-blue-300/20 via-slate-400/5 to-transparent";
    return "from-indigo-400/20 via-transparent to-transparent"; // Chuva / Noite
  };

  if (loading && !weather) return <Loading />;

  return (
    <div className={`min-h-screen relative bg-gradient-to-br
${getBackground(weather?.weather[0]?.main)}
transition-all duration-1000
p-6 md:p-12
flex items-center justify-center overflow-x-hidden
animate-[backgroundMove_12s_ease-in-out_infinite]
`}>
      {/* EFEITOS DE CLIMA ATIVOS NO FUNDO */}
      <WeatherEffects condition={weather?.weather[0]?.main} />

      {/* O SOL REAL / ORBE ATMOSFÉRICO PREMIUM */}
      {/* SOL REALISTA */}
<div className="absolute top-[-120px] left-[-120px] z-0 pointer-events-none">
  
  {/* Glow externo */}
  <div className="absolute w-[500px] h-[500px] rounded-full bg-yellow-300/20 blur-[120px] animate-pulse" />

  {/* Aura */}
  <div className="absolute w-[350px] h-[350px] rounded-full bg-orange-400/20 blur-[60px]" />

  {/* Sol */}
  <div className="relative w-[220px] h-[220px] rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-500 shadow-[0_0_120px_rgba(255,180,0,0.45)]">
    
    {/* Reflexo */}
    <div className="absolute top-6 left-10 w-24 h-24 rounded-full bg-white/40 blur-2xl" />

  </div>
</div>

      <div className="w-full max-w-6xl mx-auto z-10 space-y-10">
        
        {/* Barra de Busca Centralizada com Espaçamento Nobre */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center gap-5 text-center max-w-2xl mx-auto"
        >
          <SearchBar onSearch={fetchWeather} />
          <Favorites favorites={favorites} onSelect={fetchWeather} />
        </motion.div>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-white/90 bg-white/5 backdrop-blur-2xl border border-red-500/30 px-6 py-4 rounded-3xl text-center max-w-md mx-auto shadow-xl"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {weather && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            
            {/* Card Principal */}
            <div className="lg:col-span-1 flex">
              <WeatherCard weather={weather} />
            </div>

            {/* Grid Lateral Direita */}
            <div className="lg:col-span-2 flex flex-col justify-between gap-8">
              
              {/* Grid das caixinhas de informação super estilizadas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <InfoCard
                  title="Umidade"
                  value={`${weather.main.humidity}%`}
                  icon={<FiDroplet className="text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" size={22} />}
                />
                <InfoCard
                  title="Vento"
                  value={`${Math.round(weather.wind.speed * 3.6)} km/h`}
                  icon={<FiWind className="text-teal-400 drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]" size={22} />}
                />
                <InfoCard
                  title="Pressão"
                  value={`${weather.main.pressure} hPa`}
                  icon={<FiActivity className="text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.5)]" size={22} />}
                />
                <InfoCard
                  title="Sensação"
                  value={`${Math.round(weather.main.feels_like)}°`}
                  icon={<FiCloudRain className="text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" size={22} />}
                />
              </div>

              {/* Bloco horizontal de Previsão */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-3xl bg-white/[0.03] border border-white/10 rounded-[32px] p-6 text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden"
              >
                <h3 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-5 px-1">
                  Previsão Semanal
                </h3>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x">
                  {forecast.map((item, index) => (
                    <ForecastCard key={index} item={item} />
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;