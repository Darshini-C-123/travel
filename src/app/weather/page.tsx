// "use client";
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { differenceInDays, parseISO } from "date-fns";

// interface WeatherData {
//   date: string;
//   temperature: number | null;
//   weather: string | null;
// }

// const WeatherApp: React.FC = () => {
//   const [location, setLocation] = useState("");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
//   const [error, setError] = useState("");

//   const fetchCoordinates = async (city: string) => {
//     try {
//       const response = await axios.get(
//         `https://geocoding-api.open-meteo.com/v1/search`,
//         {
//           params: { name: city },
//         }
//       );

//       if (response.data.results && response.data.results.length > 0) {
//         const { latitude, longitude } = response.data.results[0];
//         return { latitude, longitude };
//       } else {
//         throw new Error("Location not found");
//       }
//     } catch (err) {
//       throw new Error("Failed to fetch coordinates");
//     }
//   };

//   const fetchWeather = async () => {
//     if (!location || !fromDate || !toDate) {
//       setError("Please provide all inputs.");
//       return;
//     }

//     console.log(fromDate);
//     console.log(toDate);

//     try {
//       setError("");
//       const { latitude, longitude } = await fetchCoordinates(location);
//       //   const url = "https://api.open-meteo.com/v1/forecast";
//       //   const params = {
//       //     latitude,
//       //     longitude,

//       //     start_date: fromDate,
//       //     end_date: toDate,
//       //     daily: "temperature_2m_max,temperature_2m_min",
//       //     timezone: "auto",
//       //   };
//       //   const responses = await fetchWeatherApi(url, params);

//       const response = await axios.get(
//         `https://api.open-meteo.com/v1/forecast`,
//         {
//           params: {
//             latitude,
//             longitude,
//             start_date: fromDate,
//             end_date: toDate,
//             daily: "temperature_2m_max,temperature_2m_min",
//             timezone: "auto",
//           },
//         }
//       );

//       const forecast = response.data.daily;
//       const formattedData = forecast.time.map(
//         (date: string, index: number) => ({
//           date,
//           temperature: forecast.temperature_2m_max[index],
//           weather: `Max Temp: ${forecast.temperature_2m_max[index]}°C, Min Temp: ${forecast.temperature_2m_min[index]}°C`,
//         })
//       );

//       setWeatherData(formattedData);
//     } catch (err) {
//       setError(
//         "Failed to fetch weather data. Please check the location or dates."
//       );
//     }
//   };

//   async function demo() {
//     try {
//       const API_KEY = "87981308fdae4b6ca9a93149251201"; // Secure your API key in .env.local

//       // Calculate the number of days
//       const days =
//         differenceInDays(
//           parseISO("2025-02-03" as string),
//           parseISO("2025-02-06" as string)
//         ) + 1;

//       // Ensure the days do not exceed the API limit

//       // Fetch weather data
//       const response = await axios.get(
//         `https://api.weatherapi.com/v1/forecast.json`,
//         {
//           params: {
//             key: API_KEY,
//             q: "coorg",
//             dt: "2025-01-12",
//           },
//         }
//       );

//       const forecastData = response.data.forecast.forecastday.map(
//         (day: any) => ({
//           date: day.date,
//           maxTemp: day.day.maxtemp_c,
//           minTemp: day.day.mintemp_c,
//           condition: day.day.condition.text,
//         })
//       );

//       console.log(forecastData);
//     } catch (error: any) {
//       console.log(error);
//     }
//   }

//   useEffect(() => {
//     demo();
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Weather App</h1>
//       <div style={{ marginBottom: "20px" }}>
//         <label>
//           Location:
//           <input
//             type="text"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//           />
//         </label>
//         <label>
//           From Date:
//           <input
//             type="date"
//             value={fromDate}
//             onChange={(e) => setFromDate(e.target.value)}
//           />
//         </label>
//         <label>
//           To Date:
//           <input
//             type="date"
//             value={toDate}
//             onChange={(e) => setToDate(e.target.value)}
//           />
//         </label>
//         <button onClick={fetchWeather}>Get Weather</button>
//       </div>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {weatherData.length > 0 && (
//         <div>
//           <h2>Weather Data:</h2>
//           <ul>
//             {weatherData.map((data, index) => (
//               <li key={index}>
//                 <strong>{data.date}</strong> - {data.weather}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default WeatherApp;

import React from "react";

const Weather = () => {
  return <div>Weather</div>;
};

export default Weather;
