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

function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}