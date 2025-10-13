export function initBlackhole(container, onEnterCallback) {
    const h = container.offsetHeight;
    const w = container.offsetWidth;
    const cw = w;
    const ch = h;
    const maxorbit = 255; // distance from center
    const centery = ch / 2;
    const centerx = cw / 2;

    const startTime = new Date().getTime();
    let currentTime = 0;

    const stars = [];
    let collapse = false; // if hovered
    let expanse = false; // if clicked

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    container.appendChild(canvas);
    const context = canvas.getContext("2d");

    let animationFrameId;

    context.globalCompositeOperation = "multiply";

    function setDPI(canvas, dpi) {
        if (!canvas.style.width) canvas.style.width = canvas.width + 'px';
        if (!canvas.style.height) canvas.style.height = canvas.height + 'px';

        const scaleFactor = dpi / 96;
        canvas.width = Math.ceil(canvas.width * scaleFactor);
        canvas.height = Math.ceil(canvas.height * scaleFactor);
        const ctx = canvas.getContext('2d');
        ctx.scale(scaleFactor, scaleFactor);
    }

    function rotate(cx, cy, x, y, angle) {
        const radians = angle;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        const nx = (cos * (x - cx)) + (sin * (y - cy)) + cx;
        const ny = (cos * (y - cy)) - (sin * (x - cx)) + cy;
        return [nx, ny];
    }

    setDPI(canvas, 192);

    class Star {
        constructor() {
            const rands = [];
            rands.push(Math.random() * (maxorbit / 2) + 1);
            rands.push(Math.random() * (maxorbit / 2) + maxorbit);

            this.orbital = (rands.reduce((p, c) => p + c, 0) / rands.length);
            
            this.x = centerx;
            this.y = centery + this.orbital;

            this.yOrigin = centery + this.orbital;

            this.speed = (Math.floor(Math.random() * 2.5) + 1.5) * Math.PI / 180;
            this.rotation = 0;
            this.startRotation = (Math.floor(Math.random() * 360) + 1) * Math.PI / 180;

            this.id = stars.length;

            this.collapseBonus = this.orbital - (maxorbit * 0.7);
            if (this.collapseBonus < 0) {
                this.collapseBonus = 0;
            }

            this.color = 'rgba(255,255,255,' + (1 - ((this.orbital) / 255)) + ')';

            this.hoverPos = centery + (maxorbit / 2) + this.collapseBonus;
            this.expansePos = centery + (this.id % 100) * -10 + (Math.floor(Math.random() * 20) + 1);

            this.prevR = this.startRotation;
            this.prevX = this.x;
            this.prevY = this.y;
            
            this.originalY = this.yOrigin;

            stars.push(this);
        }

        draw() {
            if (!expanse) {
                this.rotation = this.startRotation + (currentTime * this.speed);
                if (!collapse) { // not hovered
                    if (this.y > this.yOrigin) {
                        this.y -= 2.5;
                    }
                    if (this.y < this.yOrigin - 4) {
                        this.y += (this.yOrigin - this.y) / 10;
                    }
                } else { // on hover
                    this.trail = 1;
                    if (this.y > this.hoverPos) {
                        this.y -= (this.hoverPos - this.y) / -5;
                    }
                    if (this.y < this.hoverPos - 4) {
                        this.y += 2.5;
                    }
                }
            } else { // expanse is true
                this.rotation = this.startRotation + (currentTime * (this.speed / 2));
                if (this.y > this.expansePos) {
                    this.y -= Math.floor(this.expansePos - this.y) / -80;
                }
            }

            context.save();
            context.fillStyle = this.color;
            context.strokeStyle = this.color;
            context.beginPath();
            const oldPos = rotate(centerx, centery, this.prevX, this.prevY, -this.prevR);
            context.moveTo(oldPos[0], oldPos[1]);
            context.translate(centerx, centery);
            context.rotate(this.rotation);
            context.translate(-centerx, -centery);
            context.lineTo(this.x, this.y);
            context.stroke();
            context.restore();

            this.prevR = this.rotation;
            this.prevX = this.x;
            this.prevY = this.y;
        }
    }

    const centerHover = container.querySelector('.centerHover');
    
    let hasEntered = false;
    const enterHandler = () => {
        if (hasEntered) return;
        hasEntered = true;
        collapse = false;
        expanse = true;
        if(centerHover) {
            centerHover.classList.add('open');
        }
        onEnterCallback();
    };

    const keydownHandler = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            enterHandler();
        }
    };
    
    if(centerHover) {
        centerHover.addEventListener('click', enterHandler);
        
        centerHover.addEventListener('mouseover', function() {
            if (expanse === false) {
                collapse = true;
            }
        });
        
        centerHover.addEventListener('mouseout', function() {
            if (expanse === false) {
                collapse = false;
            }
        });
    }

    document.addEventListener('keydown', keydownHandler);
    
    function loop() {
        const now = new Date().getTime();
        currentTime = (now - startTime) / 50;

        context.fillStyle = 'rgba(25,25,25,0.2)';
        context.fillRect(0, 0, cw, ch);

        for (let i = 0; i < stars.length; i++) {
            if (stars[i] !== undefined) {
                stars[i].draw();
            }
        }
        animationFrameId = requestAnimationFrame(loop);
    }

    function init() {
        context.fillStyle = 'rgba(25,25,25,1)';
        context.fillRect(0, 0, cw, ch);
        // Reduce star count for performance
        const starCount = window.innerWidth > 768 ? 2500 : 1500;
        for (let i = 0; i < starCount; i++) {
            new Star();
        }
        loop();
    }

    init();

    return () => {
        document.removeEventListener('keydown', keydownHandler);
        if(animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
        if(container) {
            container.innerHTML = '';
        }
    };
}
