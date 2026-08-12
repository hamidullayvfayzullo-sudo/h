fetch("https://api.open-meteo.com/v1/forecast?latitude=40.3864&longitude=71.7864&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia/Tashkent")
    .then(r => r.json())
    .then(d => {

        const temp = d.current.temperature_2m;
        const namlik = d.current.relative_humidity_2m;
        const shamol = d.current.wind_speed_10m;

        document.querySelector(".temp").textContent = temp + "°C";
        document.querySelector(".city").textContent = "Toshkent";
        document.getElementById("p1").textContent =
            "💧 Namlik: " + namlik + "%";

        document.getElementById("p2").textContent =
            "💨 Shamol: " + shamol + " km/soat";
    })
