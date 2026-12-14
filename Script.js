function updateClock() {
  // Finds the clock element in the HTML.
  const clock = document.getElementById("clock");

  // Displays the current time.
  if (clock) clock.textContent = new Date().toLocaleTimeString();
}

// Calls the clock function immediately.

updateClock();

// Repeats the clock update every one second (1000 milliseconds).
setInterval(updateClock, 1000);

const rovers = [
  {
    id: 1,
    zone: "Library",
    status: "Active",
    battery: 85,
    distance: 5.4,
    lastUpdated: "Just now",
    temperature: 22.5,
    sonar: 150,
    speed: 1.6,
  },
  {
    id: 2,
    zone: "Laboratory",
    status: "Idle",
    battery: 60,
    distance: 0.8,
    lastUpdated: "Just now",
    temperature: 23.0,
    sonar: 200,
    speed: 0.0,
  },
  {
    id: 3,
    zone: "Storage",
    status: "Active",
    battery: 45,
    distance: 3.2,
    lastUpdated: "Just now",
    temperature: 21.8,
    sonar: 180,
    speed: 1.2,
  },
  {
    id: 4,
    zone: "Control Room",
    status: "Active",
    battery: 90,
    distance: 7.6,
    lastUpdated: "Just now",
    temperature: 22.0,
    sonar: 170,
    speed: 1.8,
  },
  {
    id: 5,
    zone: "Maintenance",
    status: "Idle",
    battery: 70,
    distance: 3.3,
    lastUpdated: "Just now",
    temperature: 22.3,
    sonar: 160,
    speed: 0.0,
  },
  {
    id: 6,
    zone: "Cafeteria",
    status: "Active",
    battery: 55,
    distance: 2.1,
    lastUpdated: "Just now",
    temperature: 23.5,
    sonar: 190,
    speed: 1.4,
  },
];
let selectedRover;
let historyData;

function renderfleet() {
  const body = document.getElementById("rover-table-body");
  const searchInput = document.getElementById("rover-search");
  if (!body) return;
  const search = searchInput ? searchInput.value.trim().toLowerCase() : "";
  body.innerHTML = "";
  rovers
    .filter(
      (rover) =>
        String(rover.id).toLowerCase().includes(search) ||
        rover.zone.toLowerCase().includes(search),
    )
    .forEach((rover) => {
      const row = document.createElement("tr");
      if (rover.id === selectedRover) {
        row.classList.add("selected-row");
      }
      row.innerHTML = `
        <td>Rover ${rover.id}</td>
        <td>${rover.status}</td>
        <td>${rover.zone}</td>
        <td>${rover.battery}%</td>
        <td>${rover.distance} km</td>
        <td>${rover.lastUpdated}</td>
    `;
      row.addEventListener("click", () => {
        selectedRover = rover.id;
        renderfleet();
      });
      body.appendChild(row);
    });
}

const roverSearch = document.getElementById("rover-search");
if (roverSearch) roverSearch.addEventListener("input", renderfleet);

renderfleet();
