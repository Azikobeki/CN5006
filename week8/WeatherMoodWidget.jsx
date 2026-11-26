import { useState, useEffect } from "react";

function WeatherMoodWidget({ condition }) {

  const [count, setCount] = useState(0);
  const [weather, setWeather] = useState({});

  useEffect(() => {

    const weatherData = {
      Sunny: {
        emoji: "☀️",
        message: "Feeling bright and positive!"
      },
      Rainy: {
        emoji: "🌧️",
        message: "Feeling a little rainy today!"
      },
      Cloudy: {
        emoji: "☁️",
        message: "A calm and cloudy mood!"
      }
    };

    setWeather(weatherData[condition]);

  }, [condition]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="weather-card">

      <h2>{condition} Weather</h2>

      <div className="weather-emoji">
        {weather.emoji}
      </div>

      <p>{weather.message}</p>

      <button onClick={handleClick}>
        This is my mood! ({count})
      </button>

    </div>
  );
}

export default WeatherMoodWidget;