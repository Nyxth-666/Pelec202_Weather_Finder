import { useState, useEffect } from "react";
import Banner from "./assets/Banner.png";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setData(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      if (!response.ok) throw new Error("City not found");

      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen font-sans">
      <header className="text-center pt-8">
        <h1 className="text-3xl font-bold">Weather Finder</h1>
        <p className="text-gray-600 mt-1">Joshua Barotea - BSIT - 2A</p>
      </header>

      <div className="flex items-center justify-center px-16 py-6 gap-10">
        <img src={Banner} alt="banner" className="w-5/12 object-contain" />

        <div className="bg-[#B0D6E9] backdrop-blur-md rounded-xl p-6 flex flex-col gap-3 w-80 border border-[#86B0D7]">
          <input
            type="text"
            placeholder="Enter City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            className="px-4 py-2 rounded-lg border border-[#86B0D7] bg-white/60 text-sm outline-none focus:ring-2 focus:ring-cyan-200"
          />

          <button
            onClick={fetchWeather}
            className="py-2 rounded-lg border border-[#86B0D7] bg-white/50 hover:bg-white/70 font-semibold transition cursor-pointer"
          >
            {loading ? "Loading..." : "Submit"}
          </button>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {data && (
            <div className="mt-2 space-y-1 text-sm text-gray-800">
              <h2 className="text-lg font-bold">
                {data.name}, {data.sys.country}
              </h2>
              <p>🌡️ Temp: {data.main.temp}°C</p>
              <p>💧 Humidity: {data.main.humidity}%</p>
              <p>🌤️ {data.weather[0].description}</p>
              <p>💨 Wind: {data.wind.speed} m/s</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
