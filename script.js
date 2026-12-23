// ==========================================
// COSMIC EXPLORER — CELESTIAL DATABASE
// ==========================================

const objects = [
  {
  name: "Andromeda Galaxy",
  type: "Spiral Galaxy",
  distance: "2.5 million light-years",
  constellation: "Andromeda",
  imageQuery: "Andromeda Galaxy NASA Hubble",

  diameter: "Approximately 152,000 light-years",
  estimatedStars: "Hundreds of billions of stars",
  classification: "SA(s)b spiral galaxy",
  discovery: "Known since antiquity; catalogued by Charles Messier in 1764",

  description:
    "The Andromeda Galaxy, also known as Messier 31 or M31, is the nearest major spiral galaxy to our Milky Way. It contains enormous populations of stars, gas and interstellar dust arranged in a large rotating disk with prominent spiral arms. It is a major member of the Local Group of galaxies.",

  scientificSignificance:
    "Andromeda provides astronomers with an opportunity to study the structure, evolution and star formation processes of a large spiral galaxy outside our own.",

  fact:
    "The Andromeda Galaxy is approaching the Milky Way. Their future gravitational interaction is expected to reshape both galaxies over billions of years.",

  position: { x: 22, y: 30 }
},
  {
  name: "Orion Nebula",
  type: "Emission Nebula",
  distance: "Approximately 1,500 light-years",
  constellation: "Orion",
  imageQuery: "Orion Nebula Hubble NASA",

  diameter: "Approximately 15 light-years",
  composition: "Hydrogen gas, helium, dust and young stars",
  classification: "H II region",
  discovery: "Documented in astronomical records in the 17th century",

  description:
    "The Orion Nebula, also called Messier 42, is a vast cloud of gas and dust where new stars are forming. Its bright appearance is produced when energetic radiation from young stars ionizes the surrounding gas, causing it to glow.",

  scientificSignificance:
    "The Orion Nebula is an important natural laboratory for studying stellar birth, planetary system formation and the interaction between young stars and their surrounding environment.",

  fact:
    "Deep inside the nebula lies the Trapezium Cluster, a group of young, massive stars responsible for much of its illumination.",

  position: { x: 72, y: 25 }
},
  {
  name: "Milky Way",
  type: "Barred Spiral Galaxy",
  distance: "Our home galaxy",
  constellation: "Sagittarius region",
  imageQuery: "Milky Way Galactic Center NASA",

  diameter: "More than 100,000 light-years",
  estimatedStars: "Approximately 100–400 billion stars",
  centralObject: "Sagittarius A*",
  classification: "Barred spiral galaxy",

  description:
    "The Milky Way is the galaxy containing our Solar System, Earth and billions of other stars. Its structure includes a central bar, spiral arms, a stellar disk, a central bulge and an extensive halo. From Earth, its disk appears as a faint luminous band stretching across the night sky.",

  scientificSignificance:
    "Studying the Milky Way helps astronomers understand how galaxies form, evolve and distribute stars, gas, dust and dark matter. Because Earth is inside it, astronomers use observations from different wavelengths to investigate its structure.",

  fact:
    "Our Solar System takes approximately 240 million years to complete one orbit around the centre of the Milky Way.",

  position: { x: 50, y: 65 }
},{
  name: "Crab Nebula",
  type: "Supernova Remnant",
  distance: "Approximately 6,500 light-years",
  constellation: "Taurus",
  imageQuery: "Crab Nebula NASA Hubble",

  diameter: "Approximately 10–12 light-years",
  composition: "Expanding gas, dust and energetic particles",
  centralObject: "Crab Pulsar",
  historicalEvent: "Supernova observed in 1054 AD",

  description:
    "The Crab Nebula, catalogued as Messier 1, is the expanding remnant of a massive star that exploded as a supernova. Its complex structure consists of glowing filaments and energetic particles. At its centre is a neutron star known as the Crab Pulsar.",

  scientificSignificance:
    "The Crab Nebula allows scientists to investigate supernova explosions, neutron stars, magnetic fields and the acceleration of energetic particles. It emits radiation across the electromagnetic spectrum.",

  fact:
    "The Crab Pulsar rotates approximately 30 times per second and powers much of the nebula's energetic emission.",

  position: { x: 83, y: 70 }
},
  {
  name: "Sombrero Galaxy",
  type: "Spiral Galaxy",
  distance: "Approximately 28 million light-years",
  constellation: "Virgo",
  imageQuery: "Sombrero Galaxy NASA Hubble",

  diameter: "Approximately 50,000 light-years",
  estimatedClusters: "Nearly 2,000 globular clusters",
  centralObject: "Supermassive black hole",
  classification: "Nearly edge-on spiral galaxy",

  description:
    "The Sombrero Galaxy, also known as Messier 104, is famous for its bright central bulge and prominent dark dust lane. Its unusual appearance resembles a broad-brimmed hat. The galaxy is viewed nearly edge-on, making its structure particularly distinctive.",

  scientificSignificance:
    "Observations of the Sombrero Galaxy help astronomers investigate galactic structure, globular star clusters, supermassive black holes and the distribution of dust within galaxies.",

  fact:
    "The galaxy contains nearly 2,000 globular clusters, a remarkably rich population compared with the Milky Way.",

  position: { x: 35, y: 75 }
},
  {
  name: "Pleiades",
  type: "Open Star Cluster",
  distance: "Approximately 445 light-years",
  constellation: "Taurus",
  imageQuery: "Pleiades Star Cluster NASA",

  estimatedStars: "Approximately 1,000 associated stars",
  age: "Approximately 100 million years",
  composition: "Young, hot blue-white stars",
  classification: "Open star cluster",
  alternativeName: "Seven Sisters",

  description:
    "The Pleiades, also known as Messier 45, is a young open star cluster containing hundreds of gravitationally associated stars and a much larger population of related stellar members. Its brightest stars appear blue-white and are surrounded in some regions by clouds of reflective dust.",

  scientificSignificance:
    "The Pleiades provides an important opportunity to study stellar evolution, star clusters, stellar motion and the early stages of stellar development.",

  fact:
    "The cluster has been known since ancient times. Galileo was among the first astronomers to observe it through a telescope.",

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

    credit.textContent =
      "Image source: NASA / " +
      (item.data[0].center || "NASA");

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

      // Changed from lazy to eager for testing
      image.loading = "eager";

      image.hidden = true;

      const credit = document.createElement("small");

      credit.textContent = "Loading NASA image...";

      image.onload = () => {
        image.hidden = false;
      };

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

