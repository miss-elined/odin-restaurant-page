import createHome from "./home.js";
import createMenu from "./menu.js";
import createAbout from "./about.js";

let homeButton = document.querySelector("#home-button");
let menuButton = document.querySelector("#menu-button");
let aboutButton = document.querySelector("#about-button");

homeButton.addEventListener("click", createHome);
menuButton.addEventListener("click", createMenu);
aboutButton.addEventListener("click", createAbout);

createHome();
