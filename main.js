// Workshop dates are explicit so the countdown always uses a real listed session.
var workshops = [
  { name: "Design Thinking Studio", date: "2026-12-04T10:00:00" },
  { name: "Data Stories with Python", date: "2026-12-11T13:00:00" },
  { name: "Career Storytelling Lab", date: "2026-12-18T10:30:00" }
];

var countdownLabel = document.getElementById("countdown-label");
var nextSessionElement = document.getElementById("next-session");
var daysElement = document.getElementById("days");
var hoursElement = document.getElementById("hours");
var minutesElement = document.getElementById("minutes");
var secondsElement = document.getElementById("seconds");

function updateCountdown() {
  var now = new Date();
  var nextWorkshop = null;

  for (var i = 0; i < workshops.length; i++) {
    if (new Date(workshops[i].date).getTime() > now.getTime()) {
      nextWorkshop = workshops[i];
      break;
    }
  }

  if (!nextWorkshop) {
    countdownLabel.textContent = "All listed workshops have started";
    nextSessionElement.textContent = "Check back soon";
    daysElement.textContent = "0";
    hoursElement.textContent = "0";
    minutesElement.textContent = "0";
    secondsElement.textContent = "0";
    return;
  }

  nextSessionElement.textContent = new Date(nextWorkshop.date).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });

  var difference = new Date(nextWorkshop.date).getTime() - new Date().getTime();

  if (difference <= 0) {
    countdownLabel.textContent = nextWorkshop.name + " is underway";
    daysElement.textContent = "0";
    hoursElement.textContent = "0";
    minutesElement.textContent = "0";
    secondsElement.textContent = "0";
    return;
  }

  var totalSeconds = Math.floor(difference / 1000);
  var days = Math.floor(totalSeconds / 86400);
  var hours = Math.floor((totalSeconds % 86400) / 3600);
  var minutes = Math.floor((totalSeconds % 3600) / 60);
  var seconds = totalSeconds % 60;

  countdownLabel.textContent = "Next: " + nextWorkshop.name;
  daysElement.textContent = days;
  hoursElement.textContent = hours;
  minutesElement.textContent = minutes;
  secondsElement.textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Selecting a workshop card puts that workshop into the form.
var workshopLinks = document.querySelectorAll("[data-workshop]");
var workshopSelect = document.getElementById("workshop");

workshopLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    workshopSelect.value = link.getAttribute("data-workshop");
  });
});

// Basic browser-only validation for the registration form.
var form = document.getElementById("registration-form");
var errorMessage = document.getElementById("form-error");
var successMessage = document.getElementById("form-success");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMessage.hidden = true;
  successMessage.hidden = true;

  var name = document.getElementById("student-name").value.trim();
  var email = document.getElementById("student-email").value.trim();
  var department = document.getElementById("department").value;
  var workshop = workshopSelect.value;

  if (!name || !email || !department || !workshop) {
    errorMessage.textContent = "Please complete every field and choose a workshop.";
    errorMessage.hidden = false;
    return;
  }

  var emailInput = document.getElementById("student-email");
  if (!emailInput.validity.valid) {
    errorMessage.textContent = "Please enter a valid email address.";
    errorMessage.hidden = false;
    return;
  }

  successMessage.textContent =
    "Registration saved locally for " + name + ": " + workshop +
    ". This static demo does not send data to a server.";
  successMessage.hidden = false;
  form.reset();
});
