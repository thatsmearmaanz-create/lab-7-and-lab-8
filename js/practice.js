const results = document.querySelector("#results");

function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Sam";
const city = "Toronto";
let visits = 0;
visits = visits + 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show("Age 8: " + ticketLabel(8));
show("Age 30: " + ticketLabel(30));
show("Age 70: " + ticketLabel(70));