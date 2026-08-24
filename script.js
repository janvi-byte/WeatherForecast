let input = document.querySelector("input");
let button = document.querySelector("button");

let temp = document.querySelector(".temp");
let desc = document.querySelector(".desc");

let high = document.querySelector(".box1 p");
let low = document.querySelector(".box2 p");

let sec2 = document.querySelector(".sec2");

async function getWeather() {
    if (button.disabled) return;

  let city = input.value.trim();

  if (city === "") {
    alert("Please enter city name");
    return;
  }
  temp.innerHTML = `
    <h2>Loading weather...</h2>
`;

  desc.innerHTML = "";
  button.disabled = true;
  button.innerText = "Loading...";

  let apiKey = "32e4ed446641705fce6cb48ad8f2450e";

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch weather data");
    }

    input.value = "";

    temp.innerHTML = `
  <h1>${Math.round(data.main.temp)}°C</h1>
`;

    desc.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>${data.weather[0].description}</p>
        `;

    high.innerText = `High: ${Math.round(data.main.temp_max)}°C`;

    low.innerText = `Feels: ${Math.round(data.main.temp_min)}°C`;

    sec2.innerHTML = `
            <p>${data.main.humidity}%</p>
            <p>${data.wind.speed} km/h</p>
            <p>${data.clouds.all}%</p>
        `;
    button.disabled = false;
    button.innerText = "Search";
  } catch (error) {
    temp.innerHTML = `
        <h2>Unable to find weather</h2>
    `;

    desc.innerHTML = `
        <p>Please check the city name or your connection.</p>
    `;

    high.innerText = "High:";
    low.innerText = "Feels:";

    sec2.innerHTML = "";
    button.disabled = false;
    button.innerText = "Search";
  }
}

button.addEventListener("click", getWeather);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});
