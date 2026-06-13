import "./style.css";
import { basic } from "./index.js";

export function home() {
  let content = basic();


let home = document.createElement("div")
let wel = document.createElement("h1");
let t = document.createElement("h1");
let gre = document.createElement("h1");




content.style.fontWeight = "bold";
content.style.fontStyle = "italic";
content.style.border = "2px solid black";

content.style.flexDirection = "column";
content.style.fontFamily = "Arial, sans-serif";
content.style.borderRadius = "10px";

wel.textContent = "Welcome";
wel.style.textDecoration = "underline dotted";

gre.textContent = "To";
gre.style.fontFamily = "'Playfair Display', serif";

t.textContent = "Greatness";
t.style.fontFamily = "'Cinzel', serif";

home.appendChild(wel);
home.appendChild(gre);
home.appendChild(t);

home.style.display = "flex";
home.style.justifyContent = "center";
home.style.alignItems = "center";
home.style.flexDirection = "column";
home.style.width = "80%";





content.appendChild(home)


}