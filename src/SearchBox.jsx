import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import React, { useState } from 'react';

export default function SearchBox({ setWeatherData }) {
  let [city, setCity] = useState("");

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "55d722a5b44227cb60d10fa40cd309e9";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();

      if (response.ok) {
        let result = {
          feelslike: jsonResponse.main.feels_like,
          visibility: jsonResponse.visibility / 1000, // in km
          sunrise: new Date(jsonResponse.sys.sunrise * 1000).toLocaleTimeString(),
          sunset: new Date(jsonResponse.sys.sunset * 1000).toLocaleTimeString(),
          pressure: jsonResponse.main.pressure,
          humidity: jsonResponse.main.humidity,
          wind: jsonResponse.wind.speed,
          description: jsonResponse.weather[0].description,
          icon: jsonResponse.weather[0].icon,
          name: jsonResponse.name,
          country: jsonResponse.sys.country
        };

        setWeatherData(result);
      } else {
        console.error("City not found");
        setWeatherData(null);
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setWeatherData(null);
    }
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    getWeatherInfo();
    setCity("");
  };

  return (
    <div className="SearchBox">
      <h3>Search for weather:</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="City"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /><br />
        <Button variant="contained" color="primary" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}
