import axios from "axios";

const API_KEY = "B5f81676d9eeca52c9bd71810f4cb6b6";

const api = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

export const getWeatherByCity = async (city) => {
  const response = await api.get(
    `/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  return response.data;
};

export const getForecastByCity = async (city) => {
  const response = await api.get(
    `/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  return response.data;
};

export const getWeatherByCoords = async (lat, lon) => {
  const response = await api.get(
    `/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  return response.data;
};



