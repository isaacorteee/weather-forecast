import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";
import InfoCard from "../components/InfoCard";
import Loading from "../components/Loading";
import Favorites from "../components/Favorites";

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
  const [favorites, setFavorites] = useState([
    "Campinas",
    "São Paulo",
    "Rio de Janeiro",
  ]);

  const fetchWeather = async (city) => {
    try {
      setLoading(true);

      const weatherData = await getWeatherByCity(city);
      const forecastData = await getForecastByCity(city);

      setWeather(weatherData);

      setForecast(forecastData.list.slice(0, 5));

      setError("");
    } catch {
      setError("Cidade não encontrada.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const data = await getWeatherByCoords(
        position.coords.latitude,
        position.coords.longitude
      );

      fetchWeather(data.name);
    });
  }, []);

  if (loading) return <Loading />;

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${getBackground(
        weather.weather[0].main
      )} transition-all duration-1000 p-6`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <SearchBar onSearch={fetchWeather} />

          <Favorites
            favorites={favorites}
            onSelect={fetchWeather}
          />

          {error && (
            <div className="text-white bg-red-500/20 border border-red-500/30 p-4 rounded-2xl">
              {error}
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-6">
            <WeatherCard weather={weather} />

            <div className="grid grid-cols-2 gap-4">
              <InfoCard
                title="Umidade"
                value={`${weather.main.humidity}%`}
              />

              <InfoCard
                title="Vento"
                value={`${weather.wind.speed} km/h`}
              />

              <InfoCard
                title="Pressão"
                value={`${weather.main.pressure} hPa`}
              />

              <InfoCard
                title="Sensação"
                value={`${Math.round(
                  weather.main.feels_like
                )}°`}
              />
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4">
            {forecast.map((item, index) => (
              <ForecastCard key={index} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;