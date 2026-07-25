/* ===========================
   AOS
=========================== */

AOS.init({
    duration: 1000,
    once: false,
    offset: 120
});

/* ===========================
   TYPING EFFECT
=========================== */

new Typed("#typing", {

    strings: [
        "Nguyễn Đức Huynh",
        "Future Web Developer",
        "IELTS Learner"
    ],

    typeSpeed: 70,

    backSpeed: 40,

    backDelay: 1800,

    loop: true

});


/* ===========================
   PARTICLES
=========================== */

particlesJS("particles-js",{

"particles":{

"number":{
"value":90,
"density":{
"enable":true,
"value_area":900
}
},

"color":{
"value":"#00E5FF"
},

"shape":{
"type":"circle"
},

"opacity":{
"value":0.5
},

"size":{
"value":3,
"random":true
},

"line_linked":{
"enable":true,
"distance":150,
"color":"#00E5FF",
"opacity":0.2,
"width":1
},

"move":{
"enable":true,
"speed":2,
"direction":"none",
"out_mode":"out"
}

},

"interactivity":{

"detect_on":"canvas",

"events":{

"onhover":{
"enable":true,
"mode":"grab"
},

"onclick":{
"enable":true,
"mode":"push"
}

},

"modes":{

"grab":{
"distance":180,
"line_linked":{
"opacity":0.7
}
},

"push":{
"particles_nb":4
}

}

},

"retina_detect":true

});


/* ===========================
   HEADER SCROLL
=========================== */

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        header.style.background="rgba(5,8,22,.92)";

        header.style.boxShadow="0 5px 30px rgba(0,0,0,.4)";

    }

    else{

        header.style.background="rgba(255,255,255,.05)";

        header.style.boxShadow="none";

    }

});


/* ===========================
   ACTIVE NAV
=========================== */

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.offsetHeight;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/* ===========================
   SCROLL REVEAL
=========================== */

const cards=document.querySelectorAll(".card,.project");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity=0;

card.style.transform="translateY(40px)";

card.style.transition=".8s";

observer.observe(card);

});
document.addEventListener("click", function(e){

    const circle = document.createElement("span");

    circle.className = "click-effect";

    circle.style.left = e.clientX + "px";
    circle.style.top = e.clientY + "px";

    document.body.appendChild(circle);

    setTimeout(()=>{
        circle.remove();
    },600);

});
const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

let mouseX = 0;
let mouseY = 0;

let outlineX = 0;
let outlineY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
});

function animateCursor() {

    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    outline.style.left = outlineX + "px";
    outline.style.top = outlineY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();
const hoverItems = document.querySelectorAll("a, button, .card, .project");

hoverItems.forEach(item => {

    item.addEventListener("mouseenter", () => {
        outline.style.width = "60px";
        outline.style.height = "60px";
        outline.style.background = "rgba(0,229,255,.15)";
    });

    item.addEventListener("mouseleave", () => {
        outline.style.width = "35px";
        outline.style.height = "35px";
        outline.style.background = "transparent";
    });

});