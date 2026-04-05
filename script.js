async function getWeather() {

let city = document.getElementById("city").value;

let apiKey = "YOUR_API_KEY";   // Put your API key here

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);

let data = await response.json();

if(data.cod == "404"){
document.getElementById("cityName").innerHTML = "City not found";
document.getElementById("temperature").innerHTML = "";
document.getElementById("condition").innerHTML = "";
document.getElementById("humidity").innerHTML = "";
return;
}

document.getElementById("cityName").innerHTML = "City: " + data.name;

document.getElementById("temperature").innerHTML =
"Temperature: " + data.main.temp + " °C";

document.getElementById("condition").innerHTML =
"Weather: " + data.weather[0].description;

document.getElementById("humidity").innerHTML =
"Humidity: " + data.main.humidity + "%";

}