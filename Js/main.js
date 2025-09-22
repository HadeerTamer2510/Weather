let searchInput = document.querySelector(".search");
let findBtn = document.querySelector(".find");
let row = document.querySelector(".row");

async function getWeather(country = "cairo") {
  let res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=90f2c683046a4539ad0122316251709&q=${country}&days=3`);
  let data = await res.json();
  let days = data.forecast.forecastday;
  let location = data.location;
  displayData(days, location);
}

async function displayData(days, location) {
  let res = ``;
  for (let i = 0; i < days.length; i++) {
    let dateObj = new Date(days[i].date);
    let formattedDate = dateObj.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
    if (i === 0) {
      res += `
      <div class="col-md-4 mb-4 mt-5">
        <div class="card text-white bg-dark h-100 shadow">
          <div class="card-header fw-bold text-center">
            ${formattedDate}
          </div>
          <div class="card-body">
            <h5 class="card-title">${location.name}</h5>
            <h1 class="display-4">
              ${days[i].day.avgtemp_c}°C 
              <img src="https:${days[i].day.condition.icon}" style="width: 40px;" alt="${days[i].day.condition.text}">
            </h1>
            <p class="lead">${days[i].day.condition.text}</p>
            <div class="d-flex justify-content-between">
              <span><i class="fas fa-tint p-2"></i> ${days[i].day.avghumidity}%</span>
              <span><i class="fas fa-wind p-2"></i> ${days[i].day.maxwind_kph} km/h</span>
              <span><i class="fas fa-compass p-2"></i> ${days[i].hour[0].wind_dir}</span>
            </div>
          </div>
        </div>
      </div>
      `;
    } else {
      res += `
      <div class="col-md-4 mb-4 mt-5">
        <div class="card text-white bg-secondary h-100 shadow text-center">
          <div class="card-header fw-bold">${formattedDate}</div>
          <div class="card-body d-flex flex-column align-items-center justify-content-center">
            <img src="https:${days[i].day.condition.icon}" style="width: 50px;" alt="${days[i].day.condition.text}">
            <h1 mb-2 f-w-bold>${days[i].day.maxtemp_c}°C </h1>
            <h1 mb-2>${days[i].day.mintemp_c}°C</h1>
            <p class="mt-2 text-primary">${days[i].day.condition.text}</p>
          </div>
        </div>
      </div>
      `;
    }
  }

  row.innerHTML = res;
}

findBtn.addEventListener("click", function (e) {
  e.preventDefault();
  let country = searchInput.value.trim();
  if (country !== "") {
    getWeather(country);
  }
});

getWeather();
