// src/home.js
import diningUrl from "./assets/dining.jpeg";

export function loadHome() {
    const content = document.querySelector("#content");
    content.textContent = "";

    const section = document.createElement("section");
    section.className = "section";

    const hero = document.createElement("div");
    hero.className = "hero";

    const left = document.createElement("div");

    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = "Modern JS + Webpack • Multi-tab SPA (no framework)";

    const h1 = document.createElement("h1");
    h1.textContent = "Llani’s Restaurant";

    const p = document.createElement("p");
    p.textContent =
        "A simple restaurant site built with modular JavaScript. Tabs render content dynamically into a single DOM container.";

    const ctaRow = document.createElement("div");
    ctaRow.className = "cta-row";

    const cta1 = document.createElement("button");
    cta1.className = "cta primary";
    cta1.textContent = "View Menu";
    cta1.addEventListener("click", () => document.querySelector("#tab-menu")?.click());

    const cta2 = document.createElement("button");
    cta2.className = "cta";
    cta2.textContent = "About Us";
    cta2.addEventListener("click", () => document.querySelector("#tab-about")?.click());

    ctaRow.append(cta1, cta2);
    left.append(badge, h1, p, ctaRow);

    const img = document.createElement("img");
    img.src = diningUrl;
    img.alt = "Restaurant dining";

    hero.append(left, img);

    const grid = document.createElement("div");
    grid.className = "grid";

    const cards = [
        ["Signature Dishes", "Comfort food classics with a modern twist."],
        ["Fresh Ingredients", "Simple menu, strong execution, consistent quality."],
        ["Fast Service", "Built for quick iteration and easy tab switching."],
    ];

    for (const [title, desc] of cards) {
        const card = document.createElement("div");
        card.className = "card";

        const h3 = document.createElement("h3");
        h3.textContent = title;

        const cp = document.createElement("p");
        cp.textContent = desc;

        card.append(h3, cp);
        grid.appendChild(card);
    }

    section.append(hero, grid);
    content.appendChild(section);
}