"use strict";

/* ==============================
   בחירת אלמנטים מהעמוד
================================= */

const currentTimeElement = document.querySelector("#currentTime");
const themeToggleButton = document.querySelector("#themeToggle");
const deviceToggles = document.querySelectorAll(".device-toggle");
const activeDevicesElement = document.querySelector("#activeDevices");
const energyValueElement = document.querySelector("#energyValue");
const energyBarElement = document.querySelector("#energyBar");
const temperatureRange = document.querySelector("#tempRange");
const temperatureValueElement = document.querySelector("#temperatureValue");

/* ==============================
   שמירת מפתחות עבור LocalStorage
================================= */

const STORAGE_KEYS = {
  theme: "smartHomeTheme",
  devices: "smartHomeDevices"
};

/* ==============================
   עדכון שעון חי
================================= */

function updateClock() {
  const now = new Date();

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  currentTimeElement.textContent = `${hours}:${minutes}`;
}

/* ==============================
   החלפת מצב כהה / בהיר
================================= */

function setTheme(theme) {
  const isLightMode = theme === "light";

  document.body.classList.toggle("light-mode", isLightMode);
  themeToggleButton.textContent = isLightMode ? "☀️" : "🌙";

  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";

  setTheme(savedTheme);
}

/* ==============================
   עדכון מצב כרטיס לפי מתג
================================= */

function updateDeviceCard(toggle) {
  const card = toggle.closest(".device-card");

  if (!card) return;

  card.classList.toggle("is-on", toggle.checked);
}

/* ==============================
   ספירת מכשירים פעילים
================================= */

function updateActiveDevicesCount() {
  const activeDevices = [...deviceToggles].filter((toggle) => toggle.checked).length;

  activeDevicesElement.textContent = activeDevices;
}

/* ==============================
   חישוב צריכת חשמל דינמית
================================= */

function updateEnergyUsage() {
  const activeDevices = [...deviceToggles].filter((toggle) => toggle.checked).length;
  const energyValue = 20 + activeDevices * 16;

  energyValueElement.textContent = energyValue;
  energyBarElement.style.width = `${energyValue}%`;
}

/* ==============================
   שמירת מצב המכשירים
================================= */

function saveDevicesState() {
  const devicesState = [...deviceToggles].map((toggle) => toggle.checked);

  localStorage.setItem(STORAGE_KEYS.devices, JSON.stringify(devicesState));
}

/* ==============================
   טעינת מצב המכשירים מהדפדפן
================================= */

function loadDevicesState() {
  const savedState = JSON.parse(localStorage.getItem(STORAGE_KEYS.devices));

  if (!Array.isArray(savedState)) return;

  deviceToggles.forEach((toggle, index) => {
    toggle.checked = Boolean(savedState[index]);
    updateDeviceCard(toggle);
  });
}

/* ==============================
   עדכון טמפרטורה מהסליידר
================================= */

function updateTemperature() {
  temperatureValueElement.textContent = temperatureRange.value;
}

/* ==============================
   חיבור כל האירועים
================================= */

function bindEvents() {
  themeToggleButton.addEventListener("click", () => {
    const isLightMode = document.body.classList.contains("light-mode");
    setTheme(isLightMode ? "dark" : "light");
  });

  deviceToggles.forEach((toggle) => {
    toggle.addEventListener("change", () => {
      updateDeviceCard(toggle);
      updateActiveDevicesCount();
      updateEnergyUsage();
      saveDevicesState();
    });
  });

  temperatureRange.addEventListener("input", updateTemperature);
}

/* ==============================
   הפעלת האפליקציה
================================= */

function initApp() {
  loadSavedTheme();
  loadDevicesState();

  updateClock();
  updateActiveDevicesCount();
  updateEnergyUsage();
  updateTemperature();

  bindEvents();

  setInterval(updateClock, 1000);
}

initApp();