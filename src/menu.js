// src/menu.js
export function loadMenu() {
    const content = document.querySelector("#content");
    content.textContent = "";

    const wrapper = document.createElement("div");
    wrapper.classList.add("menu");

    const h1 = document.createElement("h1");
    h1.textContent = "Menu";

    const ul = document.createElement("ul");
    ["Burger", "Fries", "Milkshake"].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });

    wrapper.append(h1, ul);
    content.appendChild(wrapper);
}