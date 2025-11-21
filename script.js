const container = document.querySelector('.container');
const searchButton = document.querySelector('.search-box button');
const searchInput = document.querySelector('#city-input'); // Updated to match your HTML
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');
const errorImage = error404.querySelector('img'); // Get the image element

// Function to fetch weather data
const fetchWeatherData = () => {
    const APIKey = '41b3d414289e49efb39141443241710';
    const city = searchInput.value.trim();

    if (city === '') return; // Exit if the input is empty

    fetch(`https://api.weatherapi.com/v1/current.json?key=${APIKey}&q=${city}&aqi=no`)
        .then(response => response.json())
        .then(json => {
            console.log(json); // Debugging API response
            if (json.error) {
                // Handle error (invalid city, etc.)
                container.style.height = '400px';
                weatherBox.style.display = 'none';
                weatherDetails.style.display = 'none';
                errorImage.src = 'https://i.postimg.cc/Z5MpCJGX/404.png?nocache=' + new Date().getTime(); // Force reload
                error404.style.display = 'block';
                error404.classList.add('fadeIn');
                return;
            }

            // Hide error box if no error
            error404.style.display = 'none';
            error404.classList.remove('fadeIn');

            // Elements to update with weather info
            const image = document.querySelector('.weather-box img');
            const temperature = document.querySelector('.weather-box .temperature');
            const description = document.querySelector('.weather-box .description');
            const humidity = document.querySelector('.weather-details .humidity span');
            const wind = document.querySelector('.weather-details .wind span');

            // Weather conditions and image mapping
            const conditionImageMap = {
                'Clear': 'https://i.postimg.cc/fW9KQHL7/clear.png',
                'Rain': 'https://i.postimg.cc/HLrM4x80/rain.png',
                'Snow': 'https://i.postimg.cc/KY3K3HCJ/snow.png',
                'Cloudy': 'https://i.postimg.cc/Hx4kQDz4/cloud.png',
                'Partly cloudy': 'https://i.postimg.cc/Hx4kQDz4/cloud.png',
                'Haze': 'https://i.postimg.cc/bJWfD6cH/mist.png',
                'Mist': 'https://i.postimg.cc/bJWfD6cH/mist.png',
            };

            // Set the image based on the current weather condition
            const condition = json.current.condition.text;
            image.src = conditionImageMap[condition] || 'https://i.postimg.cc/bJWfD6cH/mist.png'; // Default if condition doesn't match

            // Update weather details
            temperature.innerHTML = `${parseInt(json.current.temp_c)}<span>°C</span>`;
            description.innerHTML = condition;
            humidity.innerHTML = `${json.current.humidity}%`;
            wind.innerHTML = `${parseInt(json.current.wind_kph)} Km/h`;

            // Display weather info
            weatherBox.style.display = '';
            weatherDetails.style.display = '';
            weatherBox.classList.add('fadeIn');
            weatherDetails.classList.add('fadeIn');
            container.style.height = '590px';
        })
        .catch(error => {
            console.error('Error fetching weather data:', error); // Debugging error
            container.style.height = '400px';
            weatherBox.style.display = 'none';
            weatherDetails.style.display = 'none';
            errorImage.src = 'https://i.postimg.cc/Z5MpCJGX/404.png?nocache=' + new Date().getTime(); // Force reload
            error404.style.display = 'block';
            error404.classList.add('fadeIn');
        });
};

// Event listener for search button click
searchButton.addEventListener('click', fetchWeatherData);

// Event listener for Enter key press
searchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        fetchWeatherData();
    }
});
