// script.js - two small features:
//   1. Light / Dark button   (the site is DARK by default)
//   2. Menu button for phones
// JavaScript only adds or removes a class name. style.css does the rest.


// ---------- STEP 1: find the things on the page ----------
var page = document.documentElement;                    // the <html> tag
var themeButton = document.getElementById("theme-btn");
var menuButton = document.getElementById("menu-btn");
var overlay = document.getElementById("overlay");


// ---------- STEP 2: LIGHT / DARK BUTTON ----------

// Change the word on the button
function updateThemeButton() {
  if (page.classList.contains("light")) {
    themeButton.textContent = "Dark";
  } else {
    themeButton.textContent = "Light";
  }
}

// Run when the theme button is clicked
function changeTheme() {
  if (page.classList.contains("light")) {
    page.classList.remove("light");
    localStorage.setItem("theme", "dark");   // remember the choice
  } else {
    page.classList.add("light");
    localStorage.setItem("theme", "light");
  }
  updateThemeButton();
}

themeButton.onclick = changeTheme;

// When the page opens, use the saved choice
if (localStorage.getItem("theme") === "light") {
  page.classList.add("light");
}
updateThemeButton();


// ---------- STEP 3: MENU BUTTON FOR PHONES ----------

// Close the menu
function closeMenu() {
  document.body.classList.remove("menu-open");
}

// Open the menu if it is closed, close it if it is open
function changeMenu() {
  if (document.body.classList.contains("menu-open")) {
    closeMenu();
  } else {
    document.body.classList.add("menu-open");
  }
}

menuButton.onclick = changeMenu;   // click the menu button
overlay.onclick = closeMenu;       // click the dark area

// The links in the menu call closeMenu() from index.html (onclick="closeMenu()")
