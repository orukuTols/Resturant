import {home} from "./home.js";
import {about} from "./about.js";
import {menu} from "./menu.js";

home();
function clearContent() {
   
    const content = document.getElementById("content");
    content.innerHTML = "";
}

const pages = {
    home,
    about,
    menu
};

document.querySelectorAll("button").forEach(btn => {
   
    btn.addEventListener("click", () => {

      


        content.style.opacity = "0"; // fade out

    setTimeout(() => {
        clearContent();
        
        const page = btn.dataset.name;
        pages[page]();
        content.style.opacity = "1"; // fade back in
    }, 700); // matches transition duration

    });

});
export function basic() {
  let body = document.querySelector("body");
  let content = document.getElementById("content");
content.style.width = "min(400px, 90vw)";
  content.style.display = "flex";
  content.style.color = "gold";
  content.style.background =
  "linear-gradient(to right, black, darkblue)";
  content.style.justifyContent = "center";
  content.style.alignItems = "center";
  content.style.transition = "opacity 0.3s ease;";

  body.appendChild(content);

  return content; // ← important, don't forget this
}
