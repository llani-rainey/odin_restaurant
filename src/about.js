// src/about.js
export function loadAbout() {
    const content = document.querySelector("#content");
    content.textContent = "";

    const wrapper = document.createElement("div");
    wrapper.classList.add("about");

    const h1 = document.createElement("h1");
    h1.textContent = "About";

    const p = document.createElement("p");
    p.textContent = "We serve simple food done well.";

    wrapper.append(h1, p);
    content.appendChild(wrapper);
}