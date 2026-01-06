(function ready(fn){
    if(document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
})(init);

function init(){
    initCarousel();
    runConfetti();
}

let canvas = document.getElementById("fireworkCanvas");
let ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

class Firework{
  constructor(){
  this.x = Math.random() * canvas.width;
  this.y = canvas.height;
  this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
  this.size = Math.random() * 3 + 2;
  this.speed = Math.random() * 1.5 + 1.5;
  this.opacity = 1;
  this.particles = [];
  this.exploded = false;
  }

  update() {
    if (!this.exploded){
    this.y -= this.speed;
    if (this.y < canvas.height/2){
      this.explode();
    }
  }else {
    this.particles.forEach((p, i) => {
      p.update();
      if (p.opacity <= 0) this.particles.splice(i, 1);
    });
  }
  }
  explode() {
    this.exploded = true;
    let particleCount = 30 + Math.floor(Math.random() * 20);
    for(let i = 0; i < particleCount; i++){
      this.particles.push(new Particle(this.x, this.y));
    }
  }

  draw(){
    if (!this.exploded){
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    }else{
      this.particles.forEach(p => p.draw());
    }
  }
  isDone(){
    return this.exploded && this.particles.length === 0;
  }
}

class Particle{
  constructor(x, y){
    this.x = x;
    this.y = y;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() -0.5) * 3;
    this.speedY = (Math.random() -0.5) * 3;
    this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    this.opacity = 1;
    this.gravity = 0.02;
  }

  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    this.speedY += this.gravity;
    this.opacity -= 0.01;
  }

  draw(){
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

let fireworks = [];

setInterval(() => {
  fireworks.push(new Firework());
}, 1000);

function animateFireworks(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((fw, i) => {
    fw.update();
    fw.draw();
    if (fw.isDone()) fireworks.splice(i, 1);
  });

  requestAnimationFrame(animateFireworks);
}
animateFireworks();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

document.addEventListener("click", function(){
  const music = document.getElementById("bgMusic");
  if(music.paused){
    music.play().catch(() => {});
  }
},{once:true});

function createSnowflake(){
  const snowContainer = document.getElementById("snowContainer");
  const snow = document.createElement("div");
  snow.classList.add("snowflake");

  snow.style.left = Math.random() * 100 + "vw";

  const size = Math.random() * 8 + 6;
  snow.style.width = size + "px";
  snow.style.height = size + "px";

  const duration = Math.random() * 7 + 7;
  snow.style.animationDuration = duration + "s";

  snow.style.animationDelay = Math.random() * 2 + "s";

  snow.style.transform = `translateX(${Math.random() * 30 - 15} px)`;

  snowContainer.appendChild(snow);

  setTimeout(() => snow.remove(), duration * 1000 + 2000);

}

setInterval(createSnowflake, 80);




function initCarousel(){
    const messages = [
        "Merry Christmas & Happy New Year!",
        "Thank you for your dedication and hard work all year long.",
        "Wishing you a joyful Christmas and a brilliant New year.",
        "May this festive season bring warmth to your home, happiness to your heart, and inspiration for a bright 2026."
    ];

    const output = document.getElementById("typed-text");
    if(!output) return;

    output.textContent="";

    let msgIndex = 0;
    let charIndex = 0;
    let typingSpeed = 170;
     let deletingSpeed = 65;
    let holdTime = 2200;
    let deleting = false;

    requestAnimationFrame(() => typeLoop());

    function typeLoop(){
        const current = messages[msgIndex];
        if(!deleting){
            output.textContent=current.substring(0, charIndex);
            charIndex++;

            if (charIndex <= current.length){
                setTimeout(typeLoop, typingSpeed);
            }else{
                deleting = true;
                setTimeout(typeLoop, holdTime);
            }
        }else{
            output.textContent=current.substring(0, charIndex);
            charIndex--;

            if(charIndex >= 0){
                setTimeout(typeLoop, deletingSpeed);
            }else{
                deleting=false;
                msgIndex=(msgIndex + 1) % messages.length;
                setTimeout(typeLoop, typingSpeed);
            }
        }
    }
    requestAnimationFrame(typeLoop);
}

function runConfetti(){
  const container = document.getElementById('confetti-layer');
  function createConfetti(){
    const div = document.createElement('div');
    div.className = 'confetti';
    div.style.width = Math.random()*8+4+'px';
    div.style.height = Math.random()*4+2+'px';

    div.style.background = ['#f8c210', '#f25757', '#3bb4c1', '#6fcf97']
    [Math.floor(Math.random()*4)];
    div.style.left = Math.random()*window.innerWidth + 'px';
    div.style.top = '-10px';
    container.appendChild(div);
    let fall = setInterval(() =>{
      div.style.top = (parseFloat(div.style.top) + Math.random() * 5 + 2) + 'px';
      div.style.transform = `rotate(${Math.random()*360}deg)`;
      if(parseFloat(div.style.top)>window.innerHeight){
        div.remove(); 
        clearInterval(fall);
      }
    },20);
  }
  setInterval(() =>{createConfetti();},200);
}

