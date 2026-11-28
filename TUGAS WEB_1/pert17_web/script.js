//Dom selection

//deklarasi 
const judul = document.getElementById("judul");

judul.innerHTML = "INI DIUBAH DENGAN JAVASCRIPT";
judul.style.backgroundColor = "Black";
judul.style.color = "cyan";
judul.style.fontFamily = "roboto";
judul.style.fontStyle = "bold";

//deklarasi by tag name
const p = document.getElementsByTagName("p");

p[0].style.backgroundColor = "purple";
p[1].style.backgroundColor = "blue";
p[2].style.backgroundColor = "green";
p[3].style.backgroundColor = "purple";

const a = document.getElementsByTagName("a");

a[0].style.backgroundColor = "orange";
a[0].style.textAlign = "center";
a[0].style.innerHTML = "Link Github";



for (i =0; i< p.length; i++){
    p[i].style.color ="white";
    p[i].innerHTML ="paragraf diubah ke " +i;
    p[i].style.fontStyle ="italic";
    p[i].style.fontSize ="25px";
}

//deklarasi by class name
const l1 =document.getElementsByClassName ("l1")
[0];

l1.style.backgroundColor ="lightblue";
l1.innerHTML = "urutan ke-1";

const l2 =document.getElementsByClassName ("l2")
[0];

l2.style.backgroundColor ="lightblue";

const l3 = document.getElementsByClassName ("l3")
[0];

l3.style.backgroundColor ="lightblue";

//deklarasi query selector
const selectionA =document.querySelector("Section#a");

selectionA.style.backgroundColor ="lightgreen";

const selectionB = document.querySelector("Section#b");

selectionB.style.backgroundColor ="lightyellow";