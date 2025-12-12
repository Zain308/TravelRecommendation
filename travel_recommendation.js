const searchBtn = document.getElementById('btnSearch');
const clearBtn = document.getElementById('btnClear');
const resultDiv = document.getElementById('resultContainer');

function search() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    resultDiv.innerHTML = ''; // Clear previous results

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            // Logic for finding "beaches"
            if (input.includes('beach')) {
                data.beaches.forEach(place => {
                    displayResult(place.name, place.imageUrl, place.description);
                });
            }
            // Logic for finding "temples"
            else if (input.includes('temple')) {
                data.temples.forEach(place => {
                    displayResult(place.name, place.imageUrl, place.description);
                });
            }
            // Logic for finding countries (e.g., "Japan", "Australia")
            else {
                // We check if the input matches any country name in the array
                const country = data.countries.find(item => item.name.toLowerCase() === input);

                if (country) {
                    // If a country is found, we loop through its CITIES
                    country.cities.forEach(city => {
                        displayResult(city.name, city.imageUrl, city.description);
                    });
                } else {
                    resultDiv.innerHTML = '<p>No results found. Try "beach", "temple", or a country name.</p>';
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultDiv.innerHTML = '<p>An error occurred while fetching data.</p>';
        });
}

// Helper function to create the HTML for each card
function displayResult(name, imageUrl, description) {
    const card = document.createElement('div');
    card.classList.add('recommendation-card');

    // Note: We assume images are in an 'images' folder or full URLs. 
    // If your JSON has relative paths (e.g., "image.jpg"), ensure the file exists.
    card.innerHTML = `
        <img src="${imageUrl}" alt="${name}">
        <div class="card-content">
            <h3>${name}</h3>
            <p>${description}</p>
            <button>Visit</button>
        </div>
    `;

    resultDiv.appendChild(card);
}

// Clear button functionality
function clearResults() {
    document.getElementById('searchInput').value = '';
    resultDiv.innerHTML = '';
}

searchBtn.addEventListener('click', search);
clearBtn.addEventListener('click', clearResults);