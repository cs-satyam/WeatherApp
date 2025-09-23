# Weather App

A simple weather application built with **React** and **Vite** that fetches real-time weather data from the [OpenWeatherMap API](https://openweathermap.org/api). This app demonstrates modern React features like hooks and component-based architecture, along with Vite’s fast development environment.

---

## Features

* Search weather by city
* Display current temperature, weather condition, and location
* Responsive and minimal design
* Fast refresh and HMR using Vite
* ESLint setup for clean and maintainable code

---

## Tech Stack

* **React** – Frontend library
* **Vite** – Development build tool
* **Fetch API** – For calling OpenWeatherMap API
* **ESLint** – Code linting
* (Optional) **TailwindCSS / CSS Modules** – Styling

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up API key

Create a `.env` file in the root directory:

```
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

> Make sure to replace `your_openweathermap_api_key` with your actual API key.

### 4. Run the development server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser to see the app.

### 5. Build for production

```bash
npm run build
```

---

## Project Structure

```
weather-app/
├─ public/
├─ src/
│  ├─ api/
│  │  └─ weatherApi.js
│  ├─ components/
│  │  └─ WeatherCard.jsx
│  ├─ App.jsx
│  └─ main.jsx
├─ .eslintrc.js
├─ index.html
├─ package.json
└─ vite.config.js
```

---

## Usage

* Type a city name in the search box
* Press Enter or click the search button
* View current weather, temperature, and description

---

## License

This project is licensed under the MIT License.
