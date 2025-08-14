import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function InfoBox({ weatherData }) {
const defaultInfo = {
  feelslike: 30,            
  visibility: 8,          
  sunrise: "06:05 AM",
  sunset: "06:45 PM",
  pressure: 1010,            
  humidity: 65,              
  wind: 3.2,                 
  description: "Partly cloudy",
  name: "New Delhi",
  country: "IN"
};


  const info = weatherData || defaultInfo;

  return (
    <Card sx={{ maxWidth: 350, margin: "2rem auto", borderRadius: 2, boxShadow: 3 }}>
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          {info.name}, {info.country}
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: "bold", mt: 1 }}>
          {info.feelslike}°C
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          {info.description}
        </Typography>

        <Typography>🌅 Sunrise: {info.sunrise}</Typography>
        <Typography>🌇 Sunset: {info.sunset}</Typography>
        <Typography>💧 Humidity: {info.humidity}%</Typography>
        <Typography>🌬 Wind: {info.wind} m/s</Typography>
        <Typography>👁 Visibility: {info.visibility} km</Typography>
        <Typography>📈 Pressure: {info.pressure} hPa</Typography>
      </CardContent>
    </Card>
  );
}

