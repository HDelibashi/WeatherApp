import React, {useState, useEffect} from 'react';
import axios from 'axios';
import Forecaststyle from './Forecast.css';



const Forecast= ({ data, lat, setLat, lon, setLon }) => {
    const [forecastData, setForecastData] = useState({});

    useEffect(() => {
        if (data && data.coord) {
            setLon(data.coord.lon);
            setLat(data.coord.lat);
        }

        const fetchForecast = async () => {
            try {
                const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=6bf42167bb764f20333a2e3877915067`;
                const response = await axios.get(forecastUrl);
                const groupedData = groupByDay(response.data.list);
                setForecastData(groupedData);
            } catch (error) {
                console.error("Error fetching weather forecast:", error);
            }
        };

        if (lat && lon) {
            fetchForecast();
        }
    }, [data, lat, lon, setLat, setLon]);

   
            const groupByDay = (data) => { 
                return data.reduce((acc, curr) => 
                    { const date = new Date(curr.dt * 1000).toLocaleDateString("en-GB", { 
                        weekday: "long", }); 

                        if (!acc[date]) { 
                            acc[date] = { entries: [], maxTemp: -Infinity, minTemp: Infinity };

                        } 
                         //   acc[date].push(curr); 
                         acc[date].maxTemp = Math.max(acc[date].maxTemp, curr.main.temp_max);
                         acc[date].minTemp = Math.min(acc[date].minTemp, curr.main.temp_min);

        // Add the current entry to the day's group
        acc[date].entries.push(curr);


                            return acc; 
                        }, {}); 
                        
                    };         


    return (
        
        <div className="forecastcontainer">
            {Object.entries(forecastData).map(([day, data]) => (
        
                <div className="forecast-card" key={day}>
                    <h3>{day.substring(0, 3)}</h3>
                    <img className="icon" alt="forecasticon" src = {`https://openweathermap.org/img/wn/${data.entries[0]?.weather[0].icon}@2x.png`} />
                    <p>
                    {Math.floor(Math.max(data.maxTemp))}°C  / {Math.floor(Math.min(data.minTemp))}°C
                    </p>
                </div>
            ))}
        
        </div>
       
    );
};

export default Forecast;


