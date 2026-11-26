import WeatherMoodWidget from "./WeatherMoodWidget";
import "./App.css";

function App() {

  return (
    <div className="App">

      <h1>My Mood Weather Widget</h1>

      <div className="weather-container">

        <WeatherMoodWidget condition="Sunny" />

        <WeatherMoodWidget condition="Rainy" />

        <WeatherMoodWidget condition="Cloudy" />

      </div>

    </div>
  );
}

export default App;