const apikey = "6c0e21b8191b80563ed03be19880526f";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";
const unit = "metric";

const getWeatherData = async (cityName) => {
    try {
        const querystr = `?q=${cityName}&appid=${apikey}&units=${unit}`;
        const fetchUrl = baseUrl + querystr;
        const response = await fetch(fetchUrl);
    
        if(response.ok) {
            document.querySelector(".error").style.display = "none";
            const jsonResponse = await response.json();
            console.log(jsonResponse);
            document.querySelector(".city").innerHTML = jsonResponse.name;
            document.querySelector(".temperature").innerHTML = `${Math.round(jsonResponse.main.temp)}°C`;
            document.querySelector(".humidity").innerHTML = `${jsonResponse.main.humidity}%`;
            document.querySelector(".wind").innerHTML = `${jsonResponse.wind.speed} km/h`;
            if(jsonResponse.weather[0].main == "Clouds") {
                weatherIcon.src = "images/clouds.png"
            }
            else if(jsonResponse.weather[0].main == "Clear") {
                weatherIcon.src = "images/clear.png"
            }
            else if(jsonResponse.weather[0].main == "Rain") {
                weatherIcon.src = "images/rain.png"
            }
            else if(jsonResponse.weather[0].main == "Mist") {
                weatherIcon.src = "images/mist.png"
            }
            else if(jsonResponse.weather[0].main == "Snow") {
                weatherIcon.src = "images/snow.png"
            }
            else if(jsonResponse.weather[0].main == "Drizzle") {
                weatherIcon.src = "images/drizzle.png"
            }
            document.querySelector(".weather").style.display = "block";
        }
        else {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
        }
    }
    catch(error) {
        console.log(error);
    }
}

const searchbox = document.querySelector(".search input");
const searchbutton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

const eventHandler = () => {
    document.querySelector(".city").innerHTML = "Loading...";
    getWeatherData(searchbox.value);
};

searchbutton.addEventListener("click", eventHandler);

searchbox.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        eventHandler();
    }
});