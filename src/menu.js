import "./style.css";
import { basic } from "./index.js";

export function menu() {

let content = basic();
content.style.width = "min(500px, 90vw)";
content.style.borderRadius = "10px";
content.style.background = "none";

let menudiv = document.createElement("div");
menudiv.style.display = "grid";
menudiv.style.gridTemplateColumns = "repeat(2, 1fr)";
menudiv.style.gridTemplateRows = "repeat(3, 1fr)";
menudiv.style.gap = "10px";
menudiv.style.justifyItems = "center";
menudiv.style.alignItems = "center";
 
menudiv.style.width = "100%";


const dishes = [
  {
    title: "Steak Royale",
    description: "Premium grilled steak served with garlic butter."
  },
  {
    title: "Ocean Delight",
    description: "Fresh salmon with lemon herb sauce."
  },
  {
    title: "Golden Pasta",
    description: "Creamy pasta topped with parmesan."
  },
  {
    title: "Classic Burger",
    description: "Juicy beef burger with house sauce."
  },
  {
    title: "Chef's Special",
    description: "A unique creation prepared daily."
  },
  {
    title: "Chocolate Heaven",
    description: "Rich chocolate dessert with vanilla cream."
  }
];


dishes.forEach((dish) => {

  let card = document.createElement("div");

  let title = document.createElement("h2");
  title.textContent = dish.title;

  let description = document.createElement("p");
  description.textContent = dish.description;

  title.style.textAlign = "center";
  

  card.style.border = "2px solid silver";
card.style.borderRadius = "10px";
card.style.background="linear-gradient(to right, black, darkblue)";
card.style.color = "white";
card.style.height = "min(150px, 30vh)";
card.style.width = "100%";

title.style.fontWeight = "bold";
title.style.fontStyle = "italic";
title.style.textDecoration = "underline dotted";

description.style.textAlign = "center";
description.style.padding = "10px";
description.style.fontWeight = "bold";
description.style.fontStyle = "italic";
description.style.color = "gold";
  card.appendChild(title);
  card.appendChild(description);

  menudiv.appendChild(card);
});


content.appendChild(menudiv);

}