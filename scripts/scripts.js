const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const clockSection = document.getElementById("clock-section");
const newYearMessage = document.getElementById("new-year-message");

const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");

const digitalClock = document.getElementById("digital-clock");
const celebrationEffects = document.getElementById("celebration-effects");

const targetDate = new Date("2027-01-01T00:00:00+01:00");

const nigeriaTimeZone = "Africa/Lagos";

let timeDifference = 0;
let celebrationTimer;
let celebrationStarted = false;

// GET NIGERIA TIME

function getNigeriaTimeParts() {
  const now = new Date(Date.now() + timeDifference);

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: nigeriaTimeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(now);

  const result = {};

  parts.forEach((part) => {
    if (part.type !== "literal") {
      result[part.type] = Number(part.value);
    }
  });

  return result;
}

// UPDATE ANALOGUE AND DIGITAL CLOCK

function updateClock() {
  if (celebrationStarted) return;

  const time = getNigeriaTimeParts();

  const hours = time.hour;
  const minutes = time.minute;
  const seconds = time.second;

  const hourDegrees = (hours % 12) * 30 + minutes * 0.5;
  const minuteDegrees = minutes * 6 + seconds * 0.1;
  const secondDegrees = seconds * 6;

  hourHand.style.transform = `translateX(-50%) rotate(${hourDegrees}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minuteDegrees}deg)`;
  secondHand.style.transform = `translateX(-50%) rotate(${secondDegrees}deg)`;

  digitalClock.textContent =
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;
}

// UPDATE COUNTDOWN

function updateCountdown() {

    const now = Date.now();
    const difference = targetDate.getTime() - now;

    // Start the celebration when the countdown reaches zero.
    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        if (!celebrationStarted) {
            startCelebration();
        }

        return;
    }

    // Calculate remaining time.
    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Display the countdown values.
    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    // Hide each unit when its value reaches zero.
    updateTimeBox("days-box", days);
    updateTimeBox("hours-box", hours);
    updateTimeBox("minutes-box", minutes);

}


// Hide a countdown box when its value reaches zero.
function updateTimeBox(boxId, value) {

    const box = document.getElementById(boxId);

    if (value === 0 && !box.classList.contains("hidden")) {

        box.classList.add("disappearing");

        // Allow the disappearance animation to finish.
        setTimeout(() => {
            box.classList.add("hidden");
        }, 500);
    }
}


// CELEBRATION SYMBOLS

function createFloatingItem() {
  const symbols = [
    "🎈",
    "🎈",
    "🎈",
    "🎉",
    "🎉",
    "🎊",
    "🎊",
    "🌸",
    "🌺",
    "🌹",
    "🌼",
    "💐",
    "✨",
    "✨",
    "⭐",
    "🌟",
    "🎆",
    "🎇",
    "🧨",
    "🥳",
    "🥂",
    "🍾",
    "❤️",
    "💖",
    "💫",
    "🎁",
    "🪅",
    "🎀",
    "🦋",
    "🌻",
    "🌷",
    "💥",
    "🎐",
    "🏆",
    "🎵",
    "🎶",
    "🙌",
    "💃",
    "🕺",
    "🎭",
    "🌈",
    "☄️",
    "🔔",
  ];

  const item = document.createElement("div");

  item.classList.add("floating-item");

  item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  item.style.left = Math.random() * 100 + "vw";

  item.style.fontSize = Math.random() * 30 + 20 + "px";

  const duration = Math.random() * 5 + 5;

  item.style.animationDuration = duration + "s";

  celebrationEffects.appendChild(item);

  setTimeout(() => {
    item.remove();
  }, duration * 1000);
}

// START CELEBRATION SYMBOLS

function startCelebrationSymbols() {
  // Create many symbols immediately
  for (let i = 0; i < 40; i++) {
    setTimeout(createFloatingItem, i * 100);
  }

  // Continue producing symbols
  celebrationTimer = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      createFloatingItem();
    }
  }, 500);
}

// START NEW YEAR CELEBRATION

function startCelebration() {
  if (celebrationStarted) return;

  celebrationStarted = true;

  // Change the background
  document.body.classList.add("celebration-mode");

  // Hide ONLY the clock section
  clockSection.classList.add("hidden");

  // Hide the countdown boxes and section
  document.querySelector(".countdown-section").style.display = "none";

  // Change the page heading
  document.getElementById("main-heading").textContent = "";

  // Display the New Year message
  newYearMessage.classList.remove("hidden");
  newYearMessage.classList.add("show-message");

  // Start celebration symbols
  startCelebrationSymbols();

  // Change browser title
  document.title = "Happy New Year 2027! 🎉";
}

// GET NIGERIA TIME FROM WORLD TIME API

async function getCurrentTime() {
  try {
    const response = await fetch(
      "https://worldtimeapi.org/api/timezone/Africa/Lagos",
    );

    if (!response.ok) {
      throw new Error("Unable to get Nigeria time");
    }

    const data = await response.json();

    const serverTime = new Date(data.utc_datetime).getTime();

    timeDifference = serverTime - Date.now();
  } catch (error) {
    console.log("Using device time, displayed in Nigeria time zone.");

    timeDifference = 0;
  }

  // Start the clocks and countdown
  updateClock();
  updateCountdown();

  setInterval(updateClock, 1000);
  setInterval(updateCountdown, 1000);
}

// START APPLICATION

getCurrentTime();
