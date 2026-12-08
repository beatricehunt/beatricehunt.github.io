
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

let cycle1 = true;
let cycle2 = true;
let cycle3 = true;
let cycle4 = true;
let cycle5 = true;
let cycle6 = true;
let cycle7 = true;
let cycle8 = true;
let cycle9 = true;
let cycle10 = true;

setInterval(function(){
    if(cycle1 === true){
        
        current1++;

    if(current1>= images.length){
        current1=0;
    }

    image1.src = images[current1];

    }

},200);

image1.addEventListener("click" ,function(){
    cycle1 = false;
});

setInterval(function(){
    if(cycle2 === true){
        
        current2++;

    if(current2>= images.length){
        current2=0;
    }

    image2.src = images[current2];

    }

},200);

image2.addEventListener("click" ,function(){
    cycle2 = false;
});

setInterval(function(){
    if(cycle3 === true){
        
        current3++;

    if(current3>= images.length){
        current3=0;
    }

    image3.src = images[current3];

    }

},200);

image3.addEventListener("click" ,function(){
    cycle3 = false;
});

setInterval(function(){
    if(cycle4 === true){
        
        current4++;

    if(current4>= images.length){
        current4=0;
    }

    image4.src = images[current4];

    }

},200);

image4.addEventListener("click" ,function(){
    cycle4 = false;
});

setInterval(function(){
    if(cycle5 === true){
        
        current5++;

    if(current5>= images.length){
        current5=0;
    }

    image5.src = images[current5];

    }

},200);

image5.addEventListener("click" ,function(){
    cycle5 = false;
});

setInterval(function(){
    if(cycle6 === true){
        
        current6++;

    if(current6>= images.length){
        current6=0;
    }

    image6.src = images[current6];

    }

},200);

image6.addEventListener("click" ,function(){
    cycle6 = false;
});

setInterval(function(){
    if(cycle7 === true){
        
        current7++;

    if(current7>= images.length){
        current7=0;
    }

    image7.src = images[current7];

    }

},200);

image7.addEventListener("click" ,function(){
    cycle7 = false;
});

setInterval(function(){
    if(cycle8 === true){
        
        current8++;

    if(current8>= images.length){
        current8=0;
    }

    image8.src = images[current8];

    }

},200);

image8.addEventListener("click" ,function(){
    cycle8 = false;
});


setInterval(function(){
    if(cycle9 === true){
        
        current9++;

    if(current9>= images.length){
        current9=0;
    }

    image9.src = images[current9];

    }

},200);

image9.addEventListener("click" ,function(){
    cycle9 = false;
});


setInterval(function(){
    if(cycle10 === true){
        
        current10++;

    if(current10>= images.length){
        current10=0;
    }

    image10.src = images[current10];

    }

},200);

image10.addEventListener("click" ,function(){
    cycle10 = false;
});


const reset = document.getElementById("reset");

reset.addEventListener("click", function(){

current1 = 0;
current2 = 0;
current3 = 0;
current4 = 0;
current5 = 0;
current6 = 0;
current7 = 0;
current8 = 0;
current9 = 0;
current10 = 0;

image1.src =images[0];
image2.src =images[0];
image3.src =images[0];
image4.src =images[0];
image5.src =images[0];
image6.src =images[0];
image7.src =images[0];
image8.src =images[0];
image9.src =images[0];
image10.src =images[0];

cycle1 = true;
cycle2 = true;
cycle3 = true;
cycle4 = true;
cycle5 = true;
cycle6 = true;
cycle7 = true;
cycle8 = true;
cycle9 = true;
cycle10 = true;


});

const save = document.getElementById("save");

save.addEventListener("click", function(){

    let finalNumber = "" + current1 + current2 + current3 + "-" + current4 + current5 + current6 + "-" + current7 + current8 + current9 + current10;

    alert("Phone number:" + finalNumber);

});

// image1.addEventListener("click",function() {
//     console.log("works");
    
//     current1++;

//     if(current1 >= images.length){
//         current1=0;
//     }

//     image1.src = images[current1];
// });

// image2.addEventListener("click",function() {
//     console.log("works");

//     current2++;

//     if(current2 >= images.length){
//         current2=0;
//     }

//     image2.src = images[current2];
// });

// image3.addEventListener("click",function() {
//     console.log("works");

//     current3++;

//     if(current3 >= images.length){
//         current3=0;
//     }

//     image3.src = images[current3];
// });

// image4.addEventListener("click",function() {
//     console.log("works");

//     current4++;

//     if(current4 >= images.length){
//         current4=0;
//     }

//     image4.src = images[current4];
// });

// image5.addEventListener("click",function() {
//     console.log("works");

//     current5++;

//     if(current5 >= images.length){
//         current5=0;
//     }

//     image5.src = images[current5];
// });

// image6.addEventListener("click",function() {
//     console.log("works");

//     current6++;

//     if(current6 >= images.length){
//         current6=0;
//     }

//     image6.src = images[current6];
// });

// image7.addEventListener("click",function() {
//     console.log("works");

//     current7++;

//     if(current7 >= images.length){
//         current7=0;
//     }

//     image7.src = images[current7];
// });

// image8.addEventListener("click",function() {
//     console.log("works");

//     current8++;

//     if(current8 >= images.length){
//         current8=0;
//     }

//     image8.src = images[current8];
// });

// image9.addEventListener("click",function() {
//     console.log("works");

//     current9++;

//     if(current9 >= images.length){
//         current9=0;
//     }

//     image9.src = images[current9];
// });

// image10.addEventListener("click",function() {
//     console.log("works");

//     current10++;

//     if(current10 >= images.length){
//         current10=0;
//     }

//     image10.src = images[current10];
// });
