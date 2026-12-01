console.log ( 
    "Royal Haven Hotel"
);

const hotelroom ="standard room";
let roomprice =45000;
console.log ("hotelroom");
let standardroom = 45000;
let numberofnight = 3;
let totalamount = standardroom * numberofnight;
console.log (
    totalamount
);
let a = 10;
let b = 7;
console.log (
    a==b
);
console.log (
    a===b
);
console.log (
    a>b
);
console.log (
    a<b
);
console.log (
    a>=b
);
console.log (
    a<=b
);
console.log (
    a!=b
);
function welcome(name)
{console.log("Welcome to Royal Haven hotel, your comfort is our priority, " + name);}
welcome("david");



const hotelname = "royalhaven";
let roomprices = 45000;
let availablerooms = 10;

function showhotelinfo ()
{console.log ("hotel name: " + hotelname);
console.log ("room prices: " + roomprices);
console.log ("availablerooms: " + availablerooms);}
showhotelinfo();

function bookroom ()
{if(availablerooms > 0) {availablerooms =availablerooms - 1; console.log("room booked successfully"); console.log ("room left:" + availablerooms)} 
else {console.log ("sorry, no rooms available");}}
bookroom ();


let heading = document.querySelector(".abouts");
heading.style.color = "blue";

let bookbutton = document.querySelector (".btn");
bookbutton.addEventListener("dblclick", function (){alert("which of the room are you interested in");});

let menutoggle = document.querySelector (".menu-toggle");
let navlink = document.querySelector (".nav-links");
menutoggle.addEventListener("click", function(){navlink.classList.toggle("show-menu");});


const heroSlides = document.querySelectorAll(".slides .slide");

let heroCurrentSlide = 0;

function showheroSlide(index) {

    heroSlides.forEach(function(slide) {
        slide.classList.remove("active");
    });
    heroSlides[index].classList.add("active");
}
function nextheroSlide() {

    heroCurrentSlide++;

    if (heroCurrentSlide >= heroSlides.length) {
        heroCurrentSlide = 0;
    }

    showheroSlide(heroCurrentSlide);
}
function prevheroSlide() {

    heroCurrentSlide--;

    if (heroCurrentSlide < 0) {
        heroCurrentSlide = heroSlides.length - 1;
    }

    showheroSlide(heroCurrentSlide);
}
setInterval(nextheroSlide, 3000);



const offerSlides = document.querySelectorAll(".slider .slide");

let offerCurrentSlide = 0;

function showofferSlide(index) {

    offerSlides.forEach(function(slide) {
        slide.classList.remove("active");
    });
    offerSlides[index].classList.add("active");
}
function nextofferSlide() {

    offerCurrentSlide++;

    if (offerCurrentSlide >= offerSlides.length) {
        offerCurrentSlide = 0;
    }

    showofferSlide(offerCurrentSlide);
}
function prevofferSlide() {

    offerCurrentSlide--;

    if (offerCurrentSlide < 0) {
        offerCurrentSlide = offerSlides.length - 1;
    }

    showofferSlide(offerCurrentSlide);
}
setInterval(nextofferSlide, 3000);



const videoSlide = document.querySelectorAll(".video-slide");

let CurrentVideo = 0;

function showVideo(index) {

    videoSlide.forEach(function(video) {
        video.classList.remove("active");
        video.pause();
        video.currenttime = 0;
    });
    videoSlide[index].classList.add("active");
}
function nextvideo() {

  CurrentVideo++;

    if (CurrentVideo >= videoSlide.length) {
        CurrentVideo = 0;
        video.src = videos [CurrentVideo];
 video.play();
    }

   showVideo(CurrentVideo);
}
function prevvideo() {

    CurrentVideo--;

    if (CurrentVideo < 0) {
        CurrentVideo = videoSlide.length - 1;
        video.src = videos [CurrentVideo];
 video.play();
    }

   showVideo(CurrentVideo);

}

showVideo(0)
setInterval(nextofferSlide, 3000);

let room = "deluxe";
switch (room) {
    case "standard": 
    console.log("standardroom: ₦45,000");
    break;
    case "deluxe":
        console.log("deluxeroom: ₦65,000");
    break;
    case "executive":
        console.log("executive suite: ₦100,000");
    break;
    case "presidential":
        console.log("presidential suite: ₦200,000");
    break;
    case "family":
        console.log("familyroom: ₦80,000");
    break;
    case "honeymoon":
        console.log("honeymoon suite: ₦150,000");
    break;
    default:
        console.log ("room type and amount not available ")
}

let payment = "opay";
switch (payment) {
    case "banktrnsfer":
        console.log ("bank transfer");
        break;
        case "opay":
        console.log ("opay");
        break;
        case "cash":
            console.log ("cash");
            break;
            default:
                console.log ("payment type not available ")

}




for (let z = 1; z <= 5; z++) {
    console.log (z);
}
for ( let h = 1; h <= 10; h++) {
    console.log ("room " + h)
}

for (let d = 1; d <= 5; d++ ) {
    console.log ("standardroom night " + d)
}

let night = 1;
while (night <= 5) {
    console.log ("number of night " + night);
    night++;
}
let Night = 1;
do { console.log ("number of night " +Night);
    Night++;
   

} while (Night <= 5);

let rooms = ["standard", "deluxe", "executive", "presidential suite" ,"family","honeymoon suite"];
rooms [0] = "standard love";
console.log (rooms);

console.log (rooms [2]);

let roomss = ["standard", "deluxe", "executive", "presidential suite" ,"family","honeymoon suite"];
for (let i = 0; i <=5; i++) {
    console.log (roomss[i]);
}

   


   
