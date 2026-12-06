// JavaScript source code

document.getElementById("weatherForm").addEventListener("reset",function() {
		 
	document.getElementById("successMessage").style.display = "none";
	
});
	document.getElementById("weatherForm").addEventListener("submit", function(e) {
		e.preventDefault();
		
		document.getElementById("successMessage").style.display = "none";
		
		const locationInput = document.getElementById("lday");
		const location = locationInput.value;

						// Valid API key is requied.
		const apiKey = "9c5ddfa967b2ca2065563b7442e3c455";

		const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;
		
		const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`;
		
		fetch(apiURL)
			.then(response => response.json())
			.then(data => {
		console.log(data);
		

			// Information
		if (data.cod === 200) {
			
				document.getElementById("successMessage").style.display = "block";
			
			const celsius = data.main.temp;
			const fahrenheit = (celsius * 9/5) + 32;

			document.getElementById("temperature").textContent =
				celsius.toFixed(1) + " °C / " + fahrenheit.toFixed(1) + " °F";
				
			document.getElementById("humidity").textContent =
				data.main.humidity + "%";
				
			document.getElementById("condition").textContent =
        data.weather[0].description;
		
			// Today weather
			const weatherCondition = data.weather[0].main;
			const weatherImage = document.querySelector("#today img");

		if (weatherCondition === "Clear") {
			weatherImage.src = "IMG/Sunny day.png";
		}
		else if (weatherCondition === "Clouds") {
			weatherImage.src = "IMG/Cloudy day.png";
		}
		else if (weatherCondition === "Rain" || weatherCondition === "Drizzle") {
			weatherImage.src = "IMG/Rainy day.png";
		}
		else if (weatherCondition === "Thunderstorm") {
			weatherImage.src = "IMG/Thunderstorm.png";
		}
		else if (weatherCondition === "Snow") {
			weatherImage.src = "IMG/Snow.png";
		}
		
		}
})
			.catch(error => {
				console.log("Error:", error);
			});
		

		fetch(forecastURL)
    .then(response => response.json())
    .then(data => {
        console.log(data);

		// Chance of rain
        const rainChance = data.list[0].pop * 100;

        document.getElementById("rain").textContent =
            rainChance.toFixed(0) + "%";
    })
    .catch(error => {
        console.log("Forecast error:", error);
		
    });
});


