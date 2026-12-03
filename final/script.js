let current1 = 0;
let current2 = 0;
let current3 = 0;
let current4 = 0;
let current5 = 0;
let current6 = 0;
let current7 = 0;
let current8 = 0;
let current9 = 0;
let current10 = 0;


const images = [
    "numbers/0.png",
    "numbers/1.png",
    "numbers/2.png",
    "numbers/3.png",
    "numbers/4.png",
    "numbers/5.png",
    "numbers/6.png",
    "numbers/7.png",
    "numbers/8.png",
    "numbers/9.png",

];

const image1 = document.getElementById("image1");
const image2 = document.getElementById("image2");
const image3 = document.getElementById("image3");
const image4 = document.getElementById("image4");
const image5 = document.getElementById("image5");
const image6 = document.getElementById("image6");
const image7 = document.getElementById("image7");
const image8 = document.getElementById("image8");
const image9 = document.getElementById("image9");
const image10 = document.getElementById("image10");

image1.addEventListener("click",function() {
    console.log("works");
    
    current1++;

    if(current1 >= images.length){
        current1=0;
    }

    image1.src = images[current1];
});

image2.addEventListener("click",function() {
    console.log("works");

    current2++;

    if(current2 >= images.length){
        current2=0;
    }

    image2.src = images[current2];
});

image3.addEventListener("click",function() {
    console.log("works");

    current3++;

    if(current3 >= images.length){
        current3=0;
    }

    image3.src = images[current3];
});

image4.addEventListener("click",function() {
    console.log("works");

    current4++;

    if(current4 >= images.length){
        current4=0;
    }

    image4.src = images[current4];
});

image5.addEventListener("click",function() {
    console.log("works");

    current5++;

    if(current5 >= images.length){
        current5=0;
    }

    image5.src = images[current5];
});

image6.addEventListener("click",function() {
    console.log("works");

    current6++;

    if(current6 >= images.length){
        current6=0;
    }

    image6.src = images[current6];
});

image7.addEventListener("click",function() {
    console.log("works");

    current7++;

    if(current7 >= images.length){
        current7=0;
    }

    image7.src = images[current7];
});

image8.addEventListener("click",function() {
    console.log("works");

    current8++;

    if(current8 >= images.length){
        current8=0;
    }

    image8.src = images[current8];
});

image9.addEventListener("click",function() {
    console.log("works");

    current9++;

    if(current9 >= images.length){
        current9=0;
    }

    image9.src = images[current9];
});

image10.addEventListener("click",function() {
    console.log("works");

    current10++;

    if(current10 >= images.length){
        current10=0;
    }

    image10.src = images[current10];
});

console.log(image1);
console.log(image2);
console.log(image3);
console.log(image4);
console.log(image5);
console.log(image6);
console.log(image7);
console.log(image8);
