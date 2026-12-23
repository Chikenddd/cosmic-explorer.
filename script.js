// ==========================================
// COSMIC EXPLORER — CELESTIAL DATABASE
// ==========================================

const objects = [
  {
    name: "Andromeda Galaxy",
    type: "Galaxy",
    distance: "2.5 million light-years",
    constellation: "Andromeda",
    imageQuery: "Andromeda Galaxy NASA",
    description:
      "Andromeda is the nearest major galaxy to the Milky Way. It contains hundreds of billions of stars and is approaching our galaxy.",
    fact:
      "Andromeda is expected to merge with the Milky Way in several billion years.",
    position: { x: 22, y: 30 }
  },
  {
    name: "Orion Nebula",
    type: "Nebula",
    distance: "1,344 light-years",
    constellation: "Orion",
    imageQuery: "Orion Nebula Hubble NASA",
    description:
      "The Orion Nebula is a large star-forming region containing young stars, gas and dust.",
    fact:
      "It is one of the brightest nebulae visible from Earth.",
    position: { x: 72, y: 25 }
  },
  {
    name: "Milky Way",
    type: "Galaxy",
    distance: "Our home galaxy",
    constellation: "Sagittarius region",
    imageQuery: "Milky Way Galactic Center NASA",
    description:
      "The Milky Way is a barred spiral galaxy containing our Solar System and hundreds of billions of stars.",
    fact:
      "Our Solar System is located in a spiral feature called the Orion Arm.",
    position: { x: 50, y: 65 }
  },
  {
    name: "Crab Nebula",
    type: "Supernova Remnant",
    distance: "6,500 light-years",
    constellation: "Taurus",
    imageQuery: "Crab Nebula NASA",
    description:
      "The Crab Nebula is an expanding cloud of material left behind by a supernova explosion observed in 1054.",
    fact:
      "At its centre is a rapidly rotating neutron star called a pulsar.",
    position: { x: 83, y: 70 }
  },
  {
    name: "Sombrero Galaxy",
    type: "Galaxy",
    distance: "Approximately 30 million light-years",
    constellation: "Virgo",
    imageQuery: "Sombrero Galaxy NASA",
    description:
      "The Sombrero Galaxy is known for its bright central bulge and prominent dark dust lane.",
    fact:
      "Its distinctive appearance makes it one of the most recognizable galaxies.",
    position: { x: 35, y: 75 }
  },
  {
    name: "Pleiades",
    type: "Star Cluster",
    distance: "Approximately 444 light-years",
    constellation: "Taurus",
    imageQuery: "Pleiades Star Cluster NASA",
    description:
      "The Pleiades is an open star cluster containing young, hot stars surrounded by reflection nebulosity.",
    fact:
      "It is also known as the Seven Sisters.",
    position: { x: 62, y: 48 }
  }
];

// ==========================================
// HTML ELEMENTS
// ==========================================

const container = document.getElementById("objects");
const search = document.getElementById("search");
const map = document.getElementById("sky-map");

const objectName = document.getElementById("object-name");
const objectDescription =
  document.getElementById("object-description");

const about = document.getElementById("about");

// Check that required HTML elements exist

if (
  !container ||
  !search ||
  !map ||
  !objectName ||
  !objectDescription ||
  !about
) {
  throw new Error(
    "Cosmic Explorer: Required HTML elements are missing."
  );
}

// ==========================================
// DISPLAY OBJECT INFORMATION
// ==========================================

function showObject(object) {
  objectName.textContent = object.name;

  objectDescription.textContent =
    `${object.description} ` +
    `Distance: ${object.distance}. ` +
    `Constellation: ${object.constellation}. ` +
    `Did you know? ${object.fact}`;

  about.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// ==========================================
// LOAD NASA IMAGE
// ==========================================

async function loadNASAImage(object, image, credit) {
  try {
    const url = new URL(
      "https://images-api.nasa.gov/search"
    );

    url.searchParams.set("q", object.imageQuery);
    url.searchParams.set("media_type", "image");
    url.searchParams.set("page_size", "10");

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(
        `NASA API returned status ${response.status}`
      );
    }

    const data = await response.json();

    const items = data?.collection?.items || [];

    // Find a result containing an image link

    const item = items.find(result =>
      result.data?.[0]?.media_type === "image" &&
      Array.isArray(result.links) &&
      result.links.some(link =>
        link.href &&
        (
          link.render === "image" ||
          link.rel === "preview"
        )
      )
    );

    if (!item) {
      throw new Error("No suitable NASA image found.");
    }

    // Prefer a full image link, then a preview link

    const imageLink =
      item.links.find(link =>
        link.render === "image" && link.href
      ) ||
      item.links.find(link =>
        link.rel === "preview" && link.href
      );

    if (!imageLink) {
      throw new Error("NASA image URL is missing.");
    }

    // Display image credit

    credit.textContent =
      "Image source: NASA / " +
      (item.data[0].center || "NASA");

    // Load the actual image

    image.src = imageLink.href;

  } catch (error) {
    console.error(
      `NASA image error for ${object.name}:`,
      error
    );

    image.remove();

    credit.textContent =
      "NASA image unavailable. Please try again later.";
  }
}

// ==========================================
// DISPLAY DATABASE CARDS
// ==========================================

function displayObjects(list) {
  container.replaceChildren();

  if (list.length === 0) {
    const message = document.createElement("p");

    message.textContent = "No celestial objects found.";

    container.appendChild(message);

    return;
  }

  list.forEach(object => {
    const card = document.createElement("article");

    card.className = "object-card";

    // OBJECT NAME

    const name = document.createElement("h3");

    name.textContent = object.name;

    card.appendChild(name);

    // ASTRONOMICAL IMAGE

    if (object.imageQuery) {
      const image = document.createElement("img");

      image.className = "object-image";
      image.alt = object.name;
      image.loading = "lazy";
      image.hidden = true;

      const credit = document.createElement("small");

      credit.textContent = "Loading NASA image...";

      // Reveal image after successful loading

      image.onload = () => {
        image.hidden = false;
      };

      // Handle image loading errors

      image.onerror = () => {
        console.error(
          "FAILED IMAGE URL:",
          image.src
        );

        image.remove();

        credit.textContent =
          "Image loading failed.";
      };

      card.append(image, credit);

      // Request NASA image

      loadNASAImage(object, image, credit);
    }

    // OBJECT TYPE

    const type = document.createElement("p");

    type.textContent = object.type;

    // OBJECT DISTANCE

    const distance = document.createElement("p");

    distance.textContent = object.distance;

    // EXPLORE BUTTON

    const button = document.createElement("button");

    button.textContent = "Explore object";

    button.type = "button";

    button.addEventListener("click", () => {
      showObject(object);
    });

    // ADD EVERYTHING TO CARD

    card.append(type, distance, button);

    container.appendChild(card);
  });
}

// ==========================================
// PRECISE SEARCH
// ==========================================

search.addEventListener("input", () => {
  const query = search.value.toLowerCase().trim();

  const filtered = objects.filter(object => {
    return (
      object.name.toLowerCase().includes(query) ||
      object.type.toLowerCase().includes(query) ||
      object.constellation.toLowerCase().includes(query)
    );
  });

  displayObjects(filtered);
});

// ==========================================
// RANDOM DISCOVERY
// ==========================================

const randomButton = document.createElement("button");

randomButton.type = "button";

randomButton.textContent =
  "Discover a random object";

randomButton.className = "random-button";

container.parentElement.insertBefore(
  randomButton,
  container
);

randomButton.addEventListener("click", () => {
  const randomIndex = Math.floor(
    Math.random() * objects.length
  );

  showObject(objects[randomIndex]);
});

// ==========================================
// INTERACTIVE ILLUSTRATIVE SKY MAP
// ==========================================

function createSkyMap() {
  map.replaceChildren();

  objects.forEach(object => {
    const marker = document.createElement("button");

    marker.type = "button";

    marker.className = "sky-marker";

    marker.textContent = "✦";

    marker.title = object.name;

    marker.setAttribute(
      "aria-label",
      `Explore ${object.name}`
    );

    marker.style.left =
      `${object.position.x}%`;

    marker.style.top =
      `${object.position.y}%`;

    marker.addEventListener("click", () => {
      showObject(object);
    });

    map.appendChild(marker);
  });

  // MAP INSTRUCTIONS

  const hint = document.createElement("p");

  hint.className = "map-hint";

  hint.textContent =
    "Select a glowing marker to explore an object.";

  map.appendChild(hint);
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayObjects(objects);

createSkyMap();

console.log("Cosmic Explorer successfully initialized.");
