// ON CLICK

const text = document.querySelector("#text")
const button = document.querySelector("#btn")

button.addEventListener("click", function(){
    text.innerText = "Button di klik text berubah";
});



// MOUSEOVER DAN MOUSEOUT

const allmouse = document.querySelector("#muover");

allmouse.addEventListener("mouseover", function(){
    allmouse.style.backgroundColor = "red";
});
allmouse.addEventListener("mouseout", function(){
    allmouse.style.backgroundColor = "blue";
});



// KEYDOWN

const kata = document.querySelector("#input")

kata.addEventListener("keydown", function () {
    console.log("yang di tekan", event.key)
});



// KEYUP

const cari = document.querySelector("#input2")

cari.addEventListener("keyup", function () {
    console.log(`yang dicari ${cari.value}`)
});
