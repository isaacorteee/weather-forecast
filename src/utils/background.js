export const getBackground = (weather) => {
  switch (weather) {
    case "Clear":
      return "from-blue-500 via-sky-400 to-cyan-300";

    case "Clouds":
      return "from-slate-700 via-slate-600 to-slate-500";

    case "Rain":
      return "from-gray-900 via-slate-800 to-blue-900";

    case "Thunderstorm":
      return "from-black via-gray-900 to-slate-800";

    case "Snow":
      return "from-slate-200 via-slate-300 to-slate-400";

    default:
      return "from-[#0f172a] via-[#1e293b] to-[#312e81]";
  }
};