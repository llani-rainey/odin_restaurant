// src/index.js
import "./style.css";
import { loadHome } from "./home";   // import the function that renders the Home tab into #content
import { loadMenu } from "./menu";   
import { loadAbout } from "./about"; 


function setActiveTab(id) {
    // id is a CSS selector string like "#tab-home" or "#tab-menu"
    // We pass in the selector of the button that should be highlighted as "active".

    document
        .querySelectorAll("nav button") // select ALL <button> elements inside <nav>
        .forEach((b) => b.classList.remove("active")); // remove active class from every button (reset)

    const btn = document.querySelector(id); // find the ONE button that matches the selector passed in (e.g. "#tab-home")
    if (btn) btn.classList.add("active");   // add the active class so it can be styled (e.g. bold/underline)
}

function initTabs() {
    // This function runs once on page load to attach event listeners to the nav buttons.

    document.querySelector("#tab-home").addEventListener("click", () => {
        // The arrow function is a wrapper: it runs ONLY when the button is clicked.
        // If you wrote loadHome() directly here, it would run immediately during setup.

        setActiveTab("#tab-home"); // visually highlight the Home button
        loadHome();                // render Home content into #content
    });

    document.querySelector("#tab-menu").addEventListener("click", () => {
        setActiveTab("#tab-menu"); // visually highlight the Menu button
        loadMenu();                // render Menu content into #content
    });

    document.querySelector("#tab-about").addEventListener("click", () => {
        setActiveTab("#tab-about"); // visually highlight the About button
        loadAbout();                // render About content into #content
    });
}

// ---- run once when the page first loads ----
initTabs();                 // attach the click handlers so tabs work
setActiveTab("#tab-home");  // set Home as the default selected tab
loadHome();                 // render Home content immediately (so page isn't blank)