
// 1. CELESTIAL OBJECT DATABASE

const objects = [
  {
    name: "Andromeda Galaxy",
    type: "Galaxy",
    distance: "2.5 million light-years",
    description:
      "Andromeda is the nearest major galaxy to the Milky Way. It contains approximately one trillion stars."
  },
  {
    name: "Orion Nebula",
    type: "Nebula",
    distance: "1,344 light-years",
    description:
      "The Orion Nebula is a massive star-forming region where new stars are born."
  },
  {
    name: "Milky Way",
    type: "Galaxy",
    distance: "Our home galaxy",
    description:
      "The Milky Way is a barred spiral galaxy containing our Solar System."
  },
  {
    name: "Crab Nebula",
    type: "Supernova Remnant",
    distance: "6,500 light-years",
    description:
      "The Crab Nebula is the remnant of a supernova explosion observed in 1054."
  },
  {
    name: "Sombrero Galaxy",
    type: "Galaxy",
    distance: "31 million light-years",
    description:
      "The Sombrero Galaxy is famous for its bright central bulge and prominent dust lane."
  },
  {
    name: "Pleiades",
    type: "Star Cluster",
    distance: "444 light-years",
    description:
      "The Pleiades is an open star cluster also known as the Seven Sisters."
  }
];

// 2. DISPLAY DATABASE

const container = document.getElementById("objects");
const search = document.getElementById("search");

let visibleObjects = objects;

function displayObjects(list) {
  visibleObjects = list;
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No objects found.</p>";
    return;
  }

  list.forEach((object, index) => {
    const card = document.createElement("div");
    card.className = "object-card";

    const name = document.createElement("h3");
    name.textContent = object.name;

    const type = document.createElement("p");
    type.textContent = object.type;

    const distance = document.createElement("p");
    distance.textContent = object.distance;

    const button = document.createElement("button");
    button.textContent = "Explore object";
    button.dataset.index = index;

    card.append(name, type, distance, button);
    container.appendChild(card);
  });
}

// 3. EXPLORE BUTTONS

container.addEventListener("click", function(event) {
  const button = event.target.closest("button");

  if (!button) return;

  const index = Number(button.dataset.index);
  const object = visibleObjects[index];

  if (!object) return;

  document.getElementById("object-name").textContent =
    object.name;

  document.getElementById("object-description").textContent =
    object.description + " Distance: " + object.distance;

  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
});

// 4. SEARCH FUNCTION

search.addEventListener("input", function() {
  const query = search.value.toLowerCase().trim();

  const filtered = objects.filter(object =>
    object.name.toLowerCase().includes(query) ||
    object.type.toLowerCase().includes(query)
  );

  displayObjects(filtered);
});

// 5. INITIALIZE DATABASE

displayObjects(objects);

// 6. ILLUSTRATIVE STAR MAP

const map = document.getElementById("sky-map");

const canvas = document.createElement("canvas");

canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.display = "block";

map.appendChild(canvas);

const ctx = canvas.getContext("2d");

function drawStars() {
  canvas.width = map.clientWidth;
  canvas.height = map.clientHeight;

  ctx.fillStyle = "#10151c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw stars

  for (let i = 0; i < 140; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = Math.random() * 1.5 + 0.5;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fillStyle = "#d9f5ff";
    ctx.fill();
  }

  // Add map labels

  ctx.fillStyle = "#57d6df";
  ctx.font = "12px Arial";

  ctx.fillText("ANDROMEDA", 20, 30);
  ctx.fillText("ORION", canvas.width - 65, canvas.height - 25);

  ctx.fillStyle = "#929ba7";
  ctx.font = "11px Arial";

  ctx.fillText(
    "Click anywhere to discover an object",
    20,
    canvas.height - 25
  );
}

// Draw map

drawStars();

// Redraw when screen size changes

window.addEventListener("resize", drawStars);

// 7. MAP INTERACTION

canvas.addEventListener("click", function() {
  const randomIndex = Math.floor(
    Math.random() * objects.length
  );

  const object = objects[randomIndex];

  document.getElementById("object-name").textContent =
    object.name;

  document.getElementById("object-description").textContent =
    object.description + " Distance: " + object.distance;

  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
});
