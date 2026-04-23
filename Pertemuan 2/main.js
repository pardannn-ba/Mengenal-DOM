const judul = document.querySelector('#judul');
judul.innerText = "judul telah diubah"
judul.style.color = "red"
judul.style.fontSize = "50px"

const paragraf = document.querySelector('.paragraf')
paragraf.innerText = "paragraf 1 telah diubah";

const paragraf2 = document.querySelector('span')
paragraf2.innerText = "paragraf 2 telah diganti";

const h2 = document.querySelectorAll('h2')
h2[0].innerText = "H2 diganti semua"
h2[1].innerText = "H2 diganti semua"


function login(){
    alert("selamat, Anda kena prank")
    console.log("prankkk")
}

const btn = document.querySelector("#btn")
btn.onclick = function(){
    alert("Haloooooo")
};


const buttonAdd = document.querySelector("#buttonAdd")
buttonAdd.addEventListener("Click", function(){
    alert("ini adalah event listener")
});