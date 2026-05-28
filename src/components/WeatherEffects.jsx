import { motion } from "framer-motion";

function WeatherEffects({ condition }) {
  // Chuva
  if (condition === "Rain" || condition === "Drizzle" || condition === "Thunderstorm") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(120)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-b from-white/200/70 to-transparent w-[1.5px] h-[120px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 20}%`,
              animation: `fall ${0.7 + Math.random() * 0.5}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    );
  }

  // Nuvens passando (para nublado ou ensolarado com poucas nuvens)
  if (condition === "Clouds" || condition === "Clear") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40 mix-blend-screen">
        <div 
          className="absolute w-[400px] h-[200px] bg-white/10 rounded-full blur-[80px]"
          style={{
            animation: `float-cloud 45s linear infinite`,
            top: "15%",
          }}
        />
        <div 
          className="absolute w-[600px] h-[300px] bg-white/5 rounded-full blur-[100px]"
          style={{
            animation: `float-cloud 60s linear infinite`,
            animationDelay: "-15s",
            top: "30%",
          }}
        />
      </div>
    );
  }

  // Névoa / Mist
  // Céu estrelado
if (condition === "Clear") {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(80)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            width: `${Math.random() * 3}px`,
            height: `${Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random(),
            animationDuration: `${2 + Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  );
}

  return null;
}

export default WeatherEffects;