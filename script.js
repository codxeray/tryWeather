const button = document.getElementById("searchBtn")

button.addEventListener("click", getWeather)

async function getWeather(){

let city = document.getElementById("cityInput").value

let apiKey = "ddcf7306844165dcec34e54edf245fec"

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

let response = await fetch(url)

let data = await response.json()

document.getElementById("weatherBox").innerHTML = `
<h2>${data.name}</h2>
<p>Temperature: ${data.main.temp} °C</p>
<p>Weather: ${data.weather[0].main}</p>
<p>Humidity: ${data.main.humidity}%</p>
`
}