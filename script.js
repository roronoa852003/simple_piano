let white1 = document.getElementById('1');
let white2 = document.getElementById('2');
let white3 = document.getElementById('3');
let white4 = document.getElementById('4');
let white5 = document.getElementById('5');
let white6 = document.getElementById('6');
let white7 = document.getElementById('7');
let white8 = document.getElementById('8');
let white9 = document.getElementById('9');
let white10 = document.getElementById('10');
let white11 = document.getElementById('11');
let black = document.querySelector('.black');
let clc=document.body;

white1.addEventListener('click', () => {
    let aud = new Audio('music/28.mp3');
    aud.currentTime = 0;
    aud.play();
});

white2.addEventListener('click', () => {
    let aud = new Audio('music/29.mp3');
    aud.currentTime = 0;
    aud.play();
});

black.addEventListener('click', () => {
    let aud = new Audio('music/30.mp3');
    aud.currentTime = 0;
    aud.play();
});
white3.addEventListener('click', () => {
    let aud = new Audio('music/31.mp3');
    aud.currentTime = 0;
    aud.play();
});

white4.addEventListener('click', () => {
    let aud = new Audio('music/32.mp3');
    aud.currentTime = 0;
    aud.play();
});

white5.addEventListener('click', () => {
    let aud = new Audio('music/33.mp3');
    aud.currentTime = 0;
    aud.play();
});

white6.addEventListener('click', () => {
    let aud = new Audio('music/34.mp3');
    aud.currentTime = 0;
    aud.play();
});

white7.addEventListener('click', () => {
    let aud = new Audio('music/35.mp3');
    aud.currentTime = 0;
    aud.play();
});

white8.addEventListener('click', () => {
    let aud = new Audio('music/36.mp3');
    aud.currentTime = 0;
    aud.play();
});

white9.addEventListener('click', () => {
    let aud = new Audio('music/37.mp3');
    aud.currentTime = 0;
    aud.play();
});

white10.addEventListener('click', () => {
    let aud = new Audio('music/38.mp3');
    aud.currentTime = 0;
    aud.play();
});

white11.addEventListener('click', () => {
    let aud = new Audio('music/39.mp3');
    aud.currentTime = 0;
    aud.play();
});


clc.addEventListener('keydown', (val) => {
    if(val.key==='a'){
        let aud = new Audio('music/28.mp3');
    aud.currentTime = 0;
    aud.play();
    }
    else if(val.key==='s'){
    let aud = new Audio('music/29.mp3');
    aud.currentTime = 0;
    aud.play();
     }
    else if(val.key==='d'){
    let aud = new Audio('music/30.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='f'){
    let aud = new Audio('music/31.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='g'){
    let aud = new Audio('music/32.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='h'){
    let aud = new Audio('music/33.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='j'){
    let aud = new Audio('music/34.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='k'){
    let aud = new Audio('music/35.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='l'){
    let aud = new Audio('music/36.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='q'){
    let aud = new Audio('music/37.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='w'){
    let aud = new Audio('music/38.mp3');
    aud.currentTime = 0;
    aud.play();
     }
     else if(val.key==='e'){
    let aud = new Audio('music/39.mp3');
    aud.currentTime = 0;
    aud.play();
     }
});

