const apikey="ce83deeb685642ecaf1163444261107";

function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return 'th'; 
    switch (day % 10) {
        case 1:  return "st";
        case 2:  return "nd";
        case 3:  return "rd";
        default: return "th";
    }
};

function createWeatherDashboard() {
    
    // 1. Main Dashboard Container Shell
    const dashboardContainer = document.createElement("div");
    dashboardContainer.className = "dashboard-container";

    // --- SEARCH HEADER ---
    const header = document.createElement("header");
    header.className = "search-box";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Search for cities...";
    input.autocomplete = "off";

    const geoBtn = document.createElement("div");
    geoBtn.className = "geo-btn";
    const searchIcon = document.createElement("i");
    searchIcon.className = "fa-solid fa-magnifying-glass";
    geoBtn.appendChild(searchIcon);

    header.appendChild(input);
    header.appendChild(geoBtn);
    dashboardContainer.appendChild(header);

    // --- MAIN SPOTLIGHT CARD ---
    const mainCard = document.createElement("main");
    mainCard.className = "main-card";

    const locationTime = document.createElement("div");
    locationTime.className = "location-time";
    const cityName = document.createElement("h2");
    cityName.textContent = "San Francisco";
    const dateTime = document.createElement("p");
    dateTime.textContent = "July 10th, 2026 • 19:34 PM";
    locationTime.appendChild(cityName);
    locationTime.appendChild(dateTime);

    const heroWeather = document.createElement("div");
    heroWeather.className = "hero-weather";
    
    const iconWrapper = document.createElement("div");
    iconWrapper.className = "icon-wrapper"; 
    const weatherHeroIcon = document.createElement("i");
    weatherHeroIcon.className = "fa-solid fa-cloud-showers-heavy rain-anim";
    iconWrapper.appendChild(weatherHeroIcon);

    const tempCondition = document.createElement("div");
    tempCondition.className = "temp-condition";
    const temperature = document.createElement("h1");
    temperature.className = "temperature";
    temperature.textContent = "16";
    const celsiusSpan = document.createElement("span");
    celsiusSpan.textContent = "°C";
    temperature.appendChild(celsiusSpan);
    
    const conditionText = document.createElement("p");
    conditionText.className = "condition";
    conditionText.textContent = "Heavy Rain";
    
    tempCondition.appendChild(temperature);
    tempCondition.appendChild(conditionText);

    heroWeather.appendChild(iconWrapper);
    heroWeather.appendChild(tempCondition);

    mainCard.appendChild(locationTime);
    mainCard.appendChild(heroWeather);
    dashboardContainer.appendChild(mainCard);

    // --- 5-DAY FORECAST SECTION ---
    const forecastSection = document.createElement("section");
    forecastSection.className = "forecast-section";
    
    const forecastTitle = document.createElement("h3");
    forecastTitle.textContent = "5-Day Forecast";
    forecastSection.appendChild(forecastTitle);

    const forecastRow = document.createElement("div");
    forecastRow.className = "forecast-row";

    // Data array to dynamically loop through forecast rows
    const forecastData = [
        { day: "Today", icon: "fa-cloud-showers-heavy", temp: "16°", active: true },
        { day: "Sun", icon: "fa-cloud-sun", temp: "19°", active: false },
        { day: "Mon", icon: "fa-sun", temp: "22°", active: false },
        { day: "Tue", icon: "fa-cloud", temp: "15°", active: false },
        { day: "Wed", icon: "fa-cloud-bolt", temp: "14°", active: false }
    ];

    forecastData.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.className = item.active ? "forecast-item active" : "forecast-item";

        const daySpan = document.createElement("span");
        daySpan.textContent = item.day;

        const icon = document.createElement("i");
        icon.className = `fa-solid ${item.icon}`;

        const tempSpan = document.createElement("span");
        tempSpan.className = "f-temp";
        tempSpan.textContent = item.temp;

        itemDiv.appendChild(daySpan);
        itemDiv.appendChild(icon);
        itemDiv.appendChild(tempSpan);
        forecastRow.appendChild(itemDiv);
    });
    
    forecastSection.appendChild(forecastRow);
    dashboardContainer.appendChild(forecastSection);

    // --- METRICS GRID SECTION ---
    const metricsSection = document.createElement("section");
    metricsSection.className = "metrics-grid";

    // Helper function to create individual metric cards quickly
    function createMetricCard(cardClass, iconClass, headerText, valueText, spanText, footerText, hasBar = false) {
        const card = document.createElement("div");
        card.className = `metric-card ${cardClass}`;

        const cardHeader = document.createElement("div");
        cardHeader.className = "card-header";
        const icon = document.createElement("i");
        icon.className = `fa-solid ${iconClass}`;
        const label = document.createElement("span");
        label.textContent = headerText;
        cardHeader.appendChild(icon);
        cardHeader.appendChild(label);

        const cardValue = document.createElement("div");
        cardValue.className = "card-value";
        cardValue.appendChild(document.createTextNode(valueText + " "));
        const valueSpan = document.createElement("span");
        valueSpan.textContent = spanText;
        cardValue.appendChild(valueSpan);

        card.appendChild(cardHeader);
        card.appendChild(cardValue);

        if (hasBar) {
            const uvBar = document.createElement("div");
            uvBar.className = "uv-bar";
            const uvProgress = document.createElement("div");
            uvProgress.className = "uv-progress";
            uvBar.appendChild(uvProgress);
            card.appendChild(uvBar);
        } else {
            const cardFooter = document.createElement("div");
            cardFooter.className = "card-footer";
            if (cardClass === "card-wind") {
                const compassIcon = document.createElement("i");
                compassIcon.className = "fa-solid fa-compass spin-anim";
                cardFooter.appendChild(compassIcon);
                cardFooter.appendChild(document.createTextNode(" " + footerText));
            } else {
                cardFooter.textContent = footerText;
            }
            card.appendChild(cardFooter);
        }

        return card;
    }

    // Append generated grid cards
    metricsSection.appendChild(createMetricCard("card-wind", "fa-wind icon-pulse", "Wind Status", "18", "km/h", "NNE"));
    metricsSection.appendChild(createMetricCard("card-humidity", "fa-droplet pulse-anim", "Humidity", "84", "%", "The dew point is 12° right now"));
    metricsSection.appendChild(createMetricCard("card-uv", "fa-sun", "UV Index", "2 ", "Low", "", true));
    metricsSection.appendChild(createMetricCard("card-vis", "fa-eye", "Visibility", "10", "km", "Perfect clear view"));
    
    dashboardContainer.appendChild(metricsSection);
    
    // 2. Inject it onto the live page body
    document.body.appendChild(dashboardContainer);
};
createWeatherDashboard();

function showError(message) {
    const existingError = document.querySelector('.error-toast');
    if (existingError) existingError.remove();

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-toast';
    errorDiv.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${message}`;

    const dashboard = document.querySelector('.dashboard-container');
    const searchBox = document.querySelector('.search-box');
    dashboard.insertBefore(errorDiv, searchBox.nextSibling);

    setTimeout(() => {
        if (document.body.contains(errorDiv)) {
            errorDiv.remove();
        }
    }, 3000);
};

let searchbtn=document.querySelector(".geo-btn");
let input=document.querySelector("input");


searchbtn.addEventListener("click",function(){
    let city=input.value;
    if(city.trim()!==""){
        fetchweatherdata(city);
        document.querySelector("input").value = "";
    }
});

input.addEventListener("keydown",function(val){
    if(val.key==="Enter"){
        let city=input.value;
        if(city.trim()!==""){
            fetchweatherdata(city);
            document.querySelector("input").value = "";
        }
    }
});

function fetchweatherdata(cityname) {
    let api_url = `https://api.weatherapi.com/v1/forecast.json?key=${apikey}&q=${cityname}&days=5&aqi=no`;
    
    fetch(api_url)
    .then((rawdata) => {
        if (!rawdata.ok) {
            throw new Error("Network response was not ok");
        }
        return rawdata.json();
    })
    .then((data) => {
        console.log(data);
        
        // --- UV INDEX UPDATE ---
        const uvValue = data.current.uv; 
        document.querySelector(".card-uv .card-value").innerHTML = `${uvValue} <span>Index</span>`;
        
        const maxUV = 12;
        const calculatePercentage = Math.min((uvValue / maxUV) * 100, 100);
        
        const uvProgressBar = document.querySelector(".uv-progress");
        if (uvProgressBar) {
            uvProgressBar.style.width = `${calculatePercentage}%`;
        }
    
        // --- DATE & TIME ---
        const localTimeStr = data.location.localtime.replace(" ", "T");
        const dateObj = new Date(localTimeStr);

        const month = dateObj.toLocaleString('en-US', { month: 'long' });
        const day = dateObj.getDate();                                    
        const year = dateObj.getFullYear();                               
        
        const hours = String(dateObj.getHours()).padStart(2, '0');
        const minutes = String(dateObj.getMinutes()).padStart(2, '0');
        const ampm = dateObj.getHours() >= 12 ? 'PM' : 'AM';

        const formattedDateTime = `${month} ${day}${getOrdinalSuffix(day)}, ${year} • ${hours}:${minutes} ${ampm}`;
        
        // --- MAIN DASHBOARD UPDATES ---
        document.querySelector(".location-time h2").textContent = data.location.name;
        document.querySelector(".location-time p").textContent = formattedDateTime;
        document.querySelector(".temperature").innerHTML = `${Math.round(data.current.temp_c)}<span>°C</span>`;
        document.querySelector(".condition").textContent = data.current.condition.text;
        
        // --- HERO ICON UPDATE ---
        const conditioncode = data.current.condition.code;
        const heroIcon = document.querySelector('.icon-wrapper i');
        const iconMap = {
            1000: "fa-sun text-yellow-500",                  
            1003: "fa-cloud-sun",                            
            1006: "fa-cloud",                                
            1009: "fa-cloud",                                
            1030: "fa-smog",                                 
            1063: "fa-cloud-rain",                           
            1183: "fa-cloud-light-rain",                     
            1240: "fa-cloud-showers-heavy rain-anim",        
            1273: "fa-cloud-bolt",                           
            default: "fa-cloud"
        };
        
        if (heroIcon) {
            heroIcon.className = "fa-solid";
            const newClass = iconMap[conditioncode] || iconMap['default'];
            newClass.split(" ").forEach(cls => heroIcon.classList.add(cls));
        }
        
        // --- 5-DAY FORECAST UPDATE ---
        const forecastItems = document.querySelectorAll(".forecast-item");
        const forecastDays = data.forecast.forecastday;

        forecastItems.forEach((item, index) => {
            // WeatherAPI free tier sometimes returns 3 days instead of 5, so we make sure the data exists
            if (forecastDays[index]) {
                const dayData = forecastDays[index];

                // 1. Update the Day Name (First one stays "Today", others become "Mon", "Tue", etc.)
                const daySpan = item.querySelector("span:first-child");
                if (index === 0) {
                    daySpan.textContent = "Today";
                } else {
                    // Convert "YYYY-MM-DD" to a short weekday name
                    const dateObj = new Date(dayData.date + "T00:00:00"); 
                    daySpan.textContent = dateObj.toLocaleDateString("en-US", { weekday: "short" });
                }

                // 2. Update the Icon using your existing iconMap
                const iconElement = item.querySelector("i");
                const conditionCode = dayData.day.condition.code;
                
                // Reset classes and apply the new icon class based on the weather code
                iconElement.className = "fa-solid"; 
                const newClass = iconMap[conditionCode] || "fa-cloud";
                newClass.split(" ").forEach(cls => iconElement.classList.add(cls));

                // 3. Update the Max Temperature
                const tempSpan = item.querySelector(".f-temp");
                tempSpan.innerHTML = `${Math.round(dayData.day.maxtemp_c)}<span>°</span>`;
            }
        });

        // --- METRIC CARDS UPDATES ---
        
        // Wind: Fixed the overwriting error and added speed update
        document.querySelector('.card-wind .card-value').innerHTML = `${Math.round(data.current.wind_kph)} <span>km/h</span>`;
        document.querySelector('.card-wind .card-footer').innerHTML = `<i class="fa-solid fa-compass spin-anim"></i> ${data.current.wind_dir}`;
        
        // Humidity
        document.querySelector('.card-humidity .card-value').innerHTML = `${data.current.humidity} <span>%</span>`;
        document.querySelector(".card-humidity .card-footer").textContent = `The dew point is ${Math.round(data.current.dewpoint_c)}° right now`;
        
        // Visibility
        document.querySelector('.card-vis .card-value').innerHTML = `${data.current.vis_km} <span>km</span>`;
        document.querySelector(".card-vis .card-footer").textContent = data.current.condition.text;
    })
    .catch((err) => {
        console.log("error: ", err);

        showError("Oops! We couldn't find that city. Please try again.");
        document.querySelector("input").value = "";      // clear out the input field so they can type again easily.
    });
};

