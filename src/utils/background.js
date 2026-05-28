export function getBackground(condition) {
  switch (condition) {
    case "Clear":
      return "from-[#0f172a] via-[#1e3a8a] to-[#312e81]";

    case "Clouds":
      return "from-[#111827] via-[#334155] to-[#1e293b]";

    case "Rain":
    case "Drizzle":
      return "from-[#020617] via-[#0f172a] to-[#1e293b]";

    case "Thunderstorm":
      return "from-[#020617] via-[#111827] to-black";

    case "Snow":
      return "from-[#334155] via-[#64748b] to-[#94a3b8]";

    default:
      return "from-[#020617] via-[#111827] to-[#1e293b]";
  }
}