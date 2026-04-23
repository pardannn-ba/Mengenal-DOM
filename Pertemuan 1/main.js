// get by Id
const judul = document.getElementById("judul")
// judul.innerText = "berubah kamu"
// judul.innerHTML = "<span>anak nya</span>"
judul.style.fontSize = "50px"
judul.style.color = "red"

// get by classname
const judul2 = document.getElementsByClassName("judul2")
// judul2[0].innerText = "judul 2 berubah"
// judul2[0].innerHTML = "ini anaknya judul 2"
judul2[0].style.fontSize = "30px"
judul2[0].style.color = "yellow"

// get by tagname
const paraghrap = document.getElementsByTagName("p")
paraghrap[0].innerText = "ini juga berubah"
paraghrap[0].style.color = "green"
paraghrap[0].style.fontSize = "50px"