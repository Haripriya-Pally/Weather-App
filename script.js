
const apiKey = "Your_API_Key";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
    const response = await fetch(apiUrl + encodeURIComponent(city) + `&appid=${apiKey}`);
    var data = await response.json();

    if (response.status == 404) {
        alert("City not found. Please enter a valid city name.");
        return;
    }

    if (!response.ok) {
        alert(data.message);
        return;
    }
    
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) +"°C" ;
    document.querySelector(".humidity").innerHTML = data.main.humidity + " %";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
    
    if (data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/drizzle.png";
    }
    else if (data.weather[0].main == "Mist"){
      weatherIcon.src = "images/mist.png";
    }
    else if (data.weather[0].main == "Rain"){
    weatherIcon.src = "images/rains.png";
    }
    else if (data.weather[0].main == "Snow"){ 
        weatherIcon.src = "images/snow.png";
    }

    document.querySelector(".weather").style.display = "block";


}
searchButton.addEventListener("click", ()=>{
    const city = searchBox.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    checkWeather(searchBox.value);
})
