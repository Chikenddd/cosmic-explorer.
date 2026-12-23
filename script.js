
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
// ELEMENTS
// ==========================================

const container = document.getElementById("objects");
const search = document.getElementById("search");
const map = document.getElementById("sky-map");

const objectName = document.getElementById("object-name");
const objectDescription =
  document.getElementById("object-description");

const about = document.getElementById("about");

if (!container || !search || !map ||
    !objectName || !objectDescription || !about) {
  throw new Error("Cosmic Explorer: Required HTML elements are missing.");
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

    const name = document.createElement("h3");
    name.textContent = object.name;

  
    // ASTRONOMICAL IMAGE
    if (object.imageQuery) {
      const image = document.createElement("img");
      image.className = "object-image";
      image.alt = object.name;
      image.loading = "lazy";
      image.hidden = true;

      const credit = document.createElement("small");
      credit.textContent = "Loading NASA image...";

      // Reveal the image only after it loads successfully
      image.onload = () => {
        image.hidden = false;
      };

      // Handle image loading errors
      image.onerror = () => {
        image.remove();
        credit.textContent = "NASA image could not be loaded.";
      };

      card.append(image, credit);

      // Build NASA API request
      const url = new URL(
        "https://images-api.nasa.gov/search"
      );

      url.searchParams.set("q", object.imageQuery);
      url.searchParams.set("media_type", "image");
      url.searchParams.set("page_size", "10");

      fetch(url.toString())
        .then(response => {
          if (!response.ok) {
            throw new Error(
              `NASA API error: ${response.status}`
            );
          }

          return response.json();
        })
        .then(data => {
          const items = data?.collection?.items || [];

          // Find an image result with a usable URL
          const item = items.find(result =>
            result.data?.[0]?.media_type === "image" &&
            Array.isArray(result.links) &&
            result.links.some(link =>
              typeof link.href === "string"
            )
          );

          if (!item) {
            throw new Error("No NASA image results found.");
          }

          // Prefer the full image link, then preview
          const imageLink =
            item.links.find(link =>
              link.render === "image" && link.href
            ) ||
            item.links.find(link =>
              link.rel === "preview" && link.href
            ) ||
            item.links.find(link =>
              link.href
            );

          if (!imageLink?.href) {
            throw new Error("No usable image URL found.");
          }

          credit.textContent =
            "Image source: NASA / " +
            (item.data[0].center || "NASA");

          image.src = imageLink.href;
        })
        .catch(error => {
          console.error(
            `Image error for ${object.name}:`,
            error
          );

          image.remove();
          credit.textContent =
            "NASA image unavailable. Please try again later.";
        });
    }


      // Set image events BEFORE assigning its URL
      image.onload = () => {
        image.hidden = false;
      };

      image.onerror = () => {
        image.remove();
        credit.textContent = "Image currently unavailable.";
      };

      card.append(image, credit);

      const url =
        "https://images-api.nasa.gov/search?q=" +
        encodeURIComponent(object.imageQuery) +
        "&media_type=image&page_size=10";

      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error("NASA API request failed");
          }
          return response.json();
        })
        .then(data => {
          const items = data.collection.items || [];

          const item = items.find(result =>
            result.data?.[0]?.media_type === "image" &&
            result.links?.some(link =>
              link.render === "image"
            )
          );

          if (!item) {
            throw new Error("No suitable image found");
          }

          const imageLink = item.links.find(
            link => link.render === "image"
          );

          credit.textContent =
            "Image source: NASA / " +
            (item.data[0].center || "NASA");

          image.src = imageLink.href;
        })
        .catch(() => {
          image.remove();
          credit.textContent = "NASA image unavailable.";
        });
    }

    const type = document.createElement("p");
    type.textContent = object.type;

    const distance = document.createElement("p");
    distance.textContent = object.distance;

    const button = document.createElement("button");
    button.textContent = "Explore object";
    button.type = "button";

    button.addEventListener("click", () => {
      showObject(object);
    });

    card.append(name, type, distance, button);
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
randomButton.textContent = "Discover a random object";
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

    marker.style.left = `${object.position.x}%`;
    marker.style.top = `${object.position.y}%`;

    marker.addEventListener("click", () => {
      showObject(object);
    });

    map.appendChild(marker);
  });

  const hint = document.createElement("p");
  hint.className = "map-hint";
  hint.textContent = "Select a glowing marker to explore an object.";

  map.appendChild(hint);
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayObjects(objects);
createSkyMap();

