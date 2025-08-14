import React, { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function App() {
  const [weatherData, setWeatherData] = useState(null);

  return (
    <>
      <SearchBox setWeatherData={setWeatherData} />
      <InfoBox weatherData={weatherData} />
    </>
  );
}
