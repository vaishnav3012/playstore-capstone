const eventContainer = document.getElementById("eventContainer");
const categoryFilter = document.getElementById("categoryFilter");

let eventsData = [];

// Fetch Data using async/await
const fetchEvents = async () => {
    try {
        const response = await fetch("events.json");
        const data = await response.json();
        eventsData = data;
        displayEvents(eventsData);
    } catch (error) {
        console.error("Error fetching events:", error);
    }
};

// Display Events
const displayEvents = (events) => {
    eventContainer.innerHTML = "";

    events.forEach(({ title, category, date }) => {
        const card = `
            <div class="col-md-4 mb-3">
                <div class="card p-3">
                    <h5>${title}</h5>
                    <p><strong>Category:</strong> ${category}</p>
                    <p><strong>Date:</strong> ${date}</p>
                </div>
            </div>
        `;
        eventContainer.innerHTML += card;
    });
};

// Filter Events
categoryFilter.addEventListener("change", () => {
    const selected = categoryFilter.value;

    if (selected === "All") {
        displayEvents(eventsData);
    } else {
        const filtered = eventsData.filter(
            event => event.category === selected
        );
        displayEvents(filtered);
    }
});

// Load events when page loads
fetchEvents();
