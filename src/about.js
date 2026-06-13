import "./style.css";
import { basic } from "./index.js";

export function about() {
      let content = basic();
   
content.style.fontWeight = "bold";
content.style.fontStyle = "italic";
content.style.border = "2px solid black";

content.style.flexDirection = "column";
content.style.borderRadius = "10px";

let aboutdiv = document.createElement("div");
aboutdiv.style.display = "flex";
aboutdiv.style.justifyContent = "center";
aboutdiv.style.alignItems = "center";
aboutdiv.style.flexDirection = "column";
aboutdiv.style.width = "80%";

let introH1 = document.createElement("p");
introH1.textContent = "Some places serve food. Tolu's Restaurant creates experiences. Blending classic charm with modern comfort, our restaurant offers a carefully curated menu, attentive service, and an atmosphere that invites guests to slow down and savor every moment. Whether it's a special occasion or an ordinary evening made extraordinary, Tolu's is where memorable dining begins.";
introH1.style.textAlign = "center"; 


aboutdiv.appendChild(introH1);

content.appendChild(aboutdiv);


}