import { useState } from "react";
import axios from "axios";

function Weather() {

  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const searchWeather = async () => {

    if(city === "") return;

    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    setData(res.data);
  };
     const today = new Date();

    const day = today.toLocaleDateString("en-US", { weekday: "long" });
    const date = today.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const time = today.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

return (
    <div className="container">
          <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
      />

      <button onClick={searchWeather}>
        Search
      </button>

      {data && (
        <div className="weather-card">
          
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          />
            <h2>{data.name}, {data.sys.country}</h2>
            <p>{day} | {date} | {time}</p>

          <h1>{data.main.temp}°C</h1>

          <p>
            Max: {data.main.temp_max}°C |
            Min: {data.main.temp_min}°C
          </p>

        </div>
     )} 

    </div>
  );
}

export default Weather;