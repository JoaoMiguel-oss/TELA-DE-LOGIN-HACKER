document.addEventListener('DOMContentLoaded', () => {

    /* ============================
       FUNÇÃO — ANIMAÇÃO CIRCULAR
       ============================ */
    function circularTransition(x, y, callback){
        const c = document.createElement("div");
        c.className = "circle-transition";
        c.style.left = x + "px";
        c.style.top = y + "px";
        document.body.appendChild(c);

        setTimeout(() => {
            c.remove();
            callback();
        }, 600);
    }

    /* ============================
       LINKS QUE USAM O EFEITO
       ============================ */
    document.addEventListener('click', (e)=>{
        if(e.target.id === "go-register"){
            e.preventDefault();
            circularTransition(e.clientX, e.clientY, () => {
                window.location.href = "register.html";
            });
        }

        if(e.target.id === "go-login"){
            e.preventDefault();
            circularTransition(e.clientX, e.clientY, () => {
                window.location.href = "index.html";
            });
        }
    });

    /* ===== Partículas do fundo ===== */
    const canvas = document.getElementById('particles');
    let ctx, w, h, particles = [], mouse = { x: -9999, y: -9999 };

    function resize() {
        if (!canvas) return;
        w = canvas.width = innerWidth;
        h = canvas.height = innerHeight;
    }

    function rand(min, max){ return Math.random()*(max-min)+min }

    function createParticles(count=60){
        particles = [];
        for(let i=0;i<count;i++){
            particles.push({
                x: Math.random()*w,
                y: Math.random()*h,
                vx: rand(-0.3,0.3),
                vy: rand(-0.15,0.15),
                r: rand(1.6,4.6),
                hue: rand(170,210)
            });
        }
    }

    function drawParticle(p){
        const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*6);
        g.addColorStop(0, `hsla(${p.hue},95%,72%,0.95)`);
        g.addColorStop(0.3, `hsla(${p.hue},90%,60%,0.45)`);
        g.addColorStop(1, `hsla(${p.hue},85%,50%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
    }

    function step(){
        if(!ctx) return;
        ctx.clearRect(0,0,w,h);
        ctx.globalCompositeOperation = 'lighter';

        for(let p of particles){
            p.x += p.vx;
            p.y += p.vy;

            if(p.x < -80) p.x = w+80;
            if(p.x > w+80) p.x = -80;
            if(p.y < -80) p.y = h+80;
            if(p.y > h+80) p.y = -80;

            drawParticle(p);
        }

        ctx.globalCompositeOperation = 'source-over';
        requestAnimationFrame(step);
    }

    if (canvas) {
        ctx = canvas.getContext('2d');
        resize();
        createParticles(Math.min(120, Math.floor((innerWidth*innerHeight)/90000)));
        step();

        addEventListener('resize', ()=>{ resize(); createParticles(Math.min(120, Math.floor((innerWidth*innerHeight)/90000))); });
        addEventListener('mousemove',(e)=>{ mouse.x=e.clientX; mouse.y=e.clientY; });
    }

});
