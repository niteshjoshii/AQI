const token = "3f89b4ac9b15a9d37b67d2161079974589eb0e6c";

async function getAQI() {

    const city = document.getElementById("cityInput").value;

    const url =
        `https://api.waqi.info/feed/${city}/?token=${token}`;

    const response = await fetch(url);

    const result = await response.json();

    if(result.status !== "ok") {
        alert("City not found");
        return;
    }

    const data = result.data;

    const aqi = data.aqi;

    // AQI STATUS
    let status = "";
    let className = "";

    if(aqi <= 50){
        status = "Good";
        className = "good";
    }
    else if(aqi <= 100){
        status = "Moderate";
        className = "moderate";
    }
    else{
        status = "Unhealthy";
        className = "unhealthy";
    }

    // UPDATE UI

    document.getElementById("city").innerText =
        data.city.name;

    document.getElementById("aqi").innerText =
        aqi;

    document.getElementById("status").innerText =
        status;

    document.getElementById("pm25").innerText =
        data.iaqi.pm25?.v || "N/A";

    document.getElementById("pm10").innerText =
        data.iaqi.pm10?.v || "N/A";

    document.getElementById("temp").innerText =
        data.iaqi.t?.v || "N/A";

    document.getElementById("humidity").innerText =
        data.iaqi.h?.v || "N/A";

    document.getElementById("card").className =
        `card ${className}`;
}