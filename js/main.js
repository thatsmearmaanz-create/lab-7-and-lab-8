// Ai was asked for a short code review and some small formatting changes

const savedItems = [];

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");

  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
});

const themeBtn = document.querySelector("#themeBtn");
const page = document.documentElement;

themeBtn.addEventListener("click", function () {
  if (page.getAttribute("data-bs-theme") === "light") {
    page.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    page.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
});

// gets the right price text for the item
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// makes the html for a card
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100 ${savedItems.includes(item.id) ? "is-saved" : ""}">
        <div class="card-body">
          <h2 class="card-title">${item.title}</h2>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button type="button" class="btn btn-primary save-btn" data-id="${item.id}" aria-pressed="${savedItems.includes(item.id)}">${savedItems.includes(item.id) ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");
const filters = document.querySelector("#filters");
const searchBox = document.querySelector("#searchBox");
let selectedCategory = "All";

// filters the items and puts the cards on the page
function renderItems() {
  const searchText = searchBox.value.toLowerCase();
  const shownItems = items.filter(function (item) {
    const categoryMatches = selectedCategory === "All" || item.category === selectedCategory;
    const searchMatches = item.title.toLowerCase().includes(searchText);
    return categoryMatches && searchMatches;
  });

  tourList.innerHTML = shownItems.map(cardHTML).join("");
  count.textContent = "Showing " + shownItems.length + " items";
}

renderItems();

filters.addEventListener("click", function (event) {
  const button = event.target.closest(".filter-btn");

  if (button) {
    selectedCategory = button.getAttribute("data-category");
    const filterButtons = filters.querySelectorAll(".filter-btn");

    for (const filterButton of filterButtons) {
      filterButton.classList.remove("is-active");
      filterButton.setAttribute("aria-pressed", "false");
    }

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");
    renderItems();
  }
});

searchBox.addEventListener("input", function () {
  renderItems();
});

tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

  if (button) {
    const itemId = Number(button.getAttribute("data-id"));

    if (savedItems.includes(itemId)) {
      const itemIndex = savedItems.indexOf(itemId);
      savedItems.splice(itemIndex, 1);
    } else {
      savedItems.push(itemId);
    }

    renderItems();
    savedCount.textContent = savedItems.length;
  }
});