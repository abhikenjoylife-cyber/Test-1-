let flights = [];

window.addEventListener('load', loadFlights);

function loadFlights() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'flights.json', true);
    xhr.onload = function() {
        if (this.status === 200) {
            flights = JSON.parse(this.responseText);
            document.getElementById('search-btn').disabled = false;
            document.getElementById('loading').style.display = 'none';
        }
    };
    xhr.send();
}

document.getElementById('search-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const departure = document.getElementById('departure').value.trim();
    const arrival = document.getElementById('arrival').value.trim();
    const date = document.getElementById('date').value;

    console.log("Searching for:", { departure, arrival, date });

    const results = flights.filter(flight => {
        const departureMatch = flight.departureCity.trim().toLowerCase() === departure.toLowerCase();
        const arrivalMatch = flight.arrivalCity.trim().toLowerCase() === arrival.toLowerCase();
        const dateMatch = flight.departureTime.startsWith(date);
        
        if (!departureMatch) console.log(`'${flight.departureCity}' !== '${departure}'`);
        if (!arrivalMatch) console.log(`'${flight.arrivalCity}' !== '${arrival}'`);
        if (!dateMatch) console.log(`'${flight.departureTime}' does not start with '${date}'`);

        return departureMatch && arrivalMatch && dateMatch;
    });

    console.log("Found flights:", results);

    displayResults(results);
});

function displayResults(results) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p>No flights found.</p>';
        return;
    }

    results.forEach(flight => {
        const flightDiv = document.createElement('div');
        flightDiv.classList.add('flight');
        flightDiv.innerHTML = `
            <h3>${flight.airline} - ${flight.flightNumber}</h3>
            <p>Departure: ${new Date(flight.departureTime).toLocaleString()}</p>
            <p>Arrival: ${new Date(flight.arrivalTime).toLocaleString()}</p>
            <p>Price: $${flight.price.toFixed(2)}</p>
            <button onclick="bookFlight('${flight.flightNumber}')">Book Now</button>
        `;
        resultsContainer.appendChild(flightDiv);
    });
}

function bookFlight(flightNumber) {
    alert(`Flight ${flightNumber} has been booked successfully!`);
}

function createChart() {
    const airlineCounts = {};
    flights.forEach(flight => {
        airlineCounts[flight.airline] = (airlineCounts[flight.airline] || 0) + 1;
    });

    const labels = Object.keys(airlineCounts);
    const data = Object.values(airlineCounts);

    const ctx = document.getElementById('flightChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Number of Flights',
                data: data,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(199, 199, 199, 0.6)',
                    'rgba(83, 102, 255, 0.6)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(199, 199, 199, 1)',
                    'rgba(83, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

window.addEventListener('load', createChart);

function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}