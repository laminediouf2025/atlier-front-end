// let ElementDiv=document.getElementsByTagName("div")
// console.log(ElementDiv);
// ElementDiv[0].innerText="test"
// let ElementDiv2=document.getElementsByClassName("div2")
// console.log(ElementDiv2);
// ElementDiv2[0].innerText="content"
// let Elementul=document.getElementById("menu");
// console.log(Elementul);
// let Elementli=document.createElement("li")
// let textli=document.createTextNode("services");
// Elementli.appendChild(textli);
// Elementul.appendChild(Elementli);
// let Elementli2=document.createElement("li")
// let textli2=document.createTextNode("contact")
// Elementli2.appendChild(textli2);
// Elementul.appendChild(Elementli2)
// Elementli.style.color="red"
// Elementli2.style.color="blue"
let ElementDivGp=document.createElement("div");
let ElementImg=document.createElement("img");
let ElementDivp=document.createElement("div");
let Elementh5=document.createElement("h5")
let Elementp=document.createElement("p")
let Elementa=document.createElement("a")
let texth5=document.createTextNode("Card title");
Elementh5.appendChild(texth5);
ElementDivp.appendChild(Elementh5);
ElementDivGp.appendChild(ElementDivp)

