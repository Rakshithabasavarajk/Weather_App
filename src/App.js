import { useState } from "react";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const search = async () => {

    const Api = "8bd65a8f40f03a3bfc41e24c2b13e60c";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api}&units=metric`
    );

    
    const data = await response.json();

    if (data.cod !== 200) {
    alert(data.message);
    return;
  }

    console.log(data);

    setWeather(data);
  };

  return (
    <div>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={search}>
        Search
      </button>

      {weather && weather.main && (
        <div>
          <h1>{weather.name}</h1>
          <h2>{weather.main.temp}°C</h2>
        </div>
      )}

    </div>
  );
}

export default App;