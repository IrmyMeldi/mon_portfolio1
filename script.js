const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}
});
},
{
threshold:0.2
});

sections.forEach(section=>{
observer.observe(section);

});

const text = [
"Étudiant en Data Science",
"Future AI Engineer",
"Développeur en Java Script & Language C",
"Passionné par les Technologies"
];

let index = 0;
let char = 0;

const typing = document.querySelector(".hero h2");

function writeText(){

if(char < text[index].length){

typing.innerHTML += text[index].charAt(char);

char++;

setTimeout(writeText,100);

}

else{

setTimeout(deleteText,1500);

}

}

function deleteText(){

if(char > 0){

typing.innerHTML =
text[index].substring(0,char-1);

char--;

setTimeout(deleteText,50);

}

else{

index++;

if(index>=text.length){

index=0;

}

setTimeout(writeText,300);

}

}


typing.innerHTML="";

writeText();

const cursor = document.createElement("div");

cursor.className="cursor";

document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.background="rgba(5,8,22,.95)";

}

else{
header.style.background="rgba(5,8,22,.7)";
}
});

