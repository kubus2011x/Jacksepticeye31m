const canvas = document.getElementById('confetti');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');

const confetti = [];
const colors = ['#00ff00', '#fff', '#0f0', '#ff0'];

function random(min, max) { return Math.random() * (max - min) + min; }

function Confetto() {
    this.x = random(0, canvas.width);
    this.y = random(-20, 0);
    this.radius = random(5, 10);
    this.color = colors[Math.floor(random(0, colors.length))];
    this.speed = random(2, 5);
    this.angle = random(0, 2 * Math.PI);
}

Confetto.prototype.update = function() {
    this.y += this.speed;
    this.x += Math.sin(this.angle);
    this.angle += 0.05;
    if (this.y > canvas.height) this.y = random(-20, 0);
};

Confetto.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, 2*Math.PI);
    ctx.fillStyle = this.color;
    ctx.fill();
};

for(let i=0; i<150; i++) confetti.push(new Confetto());

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confetti.forEach(c => { c.update(); c.draw(); });
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', ()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
