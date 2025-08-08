// 樱花飘落效果
const canvas = document.getElementById('sakura');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Sakura {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 10 + 5;
        this.speed = Math.random() * 1 + 1;
        this.angle = Math.random() * 360;
        this.spin = Math.random() < 0.5 ? 1 : -1;
        this.opacity = Math.random() * 0.5 + 0.5;
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle * Math.PI/180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#ffb6c1';
        ctx.beginPath();
        ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
    
    update() {
        this.y += this.speed;
        this.angle += this.spin * 0.5;
        
        if (this.y > canvas.height) {
            this.y = Math.random() * canvas.height - canvas.height;
            this.x = Math.random() * canvas.width;
        }
    }
}

const sakuras = [];
for (let i = 0; i < 30; i++) {
    sakuras.push(new Sakura());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < sakuras.length; i++) {
        sakuras[i].update();
        sakuras[i].draw();
    }
    
    requestAnimationFrame(animate);
}

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

animate();

// 运行时间计算
function updateRuntime() {
    const startDate = new Date('2025-08-08'); // 设置你的网站上线日期
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('runtime').innerHTML = `本站已勉强运行 ${days} 天 ${hours} 小时 ${minutes} 分钟`;
}

updateRuntime();
setInterval(updateRuntime, 60000); // 每分钟更新一次
