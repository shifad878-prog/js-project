let bulb = document.querySelector("#bulb1");
let onBulb = document.querySelector("#on");
let offBulb = document.querySelector("#off");


onBulb.addEventListener("click", () => {
    console.log("clickable");
    bulb.src = "./images/bulb2.png";
})

offBulb.addEventListener("click", () => {
    bulb.src = "./images/bulb1.jpg";
})

