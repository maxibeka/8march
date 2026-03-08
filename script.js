document.addEventListener('DOMContentLoaded', () => {
    const inputScreen = document.getElementById('input-screen');
    const greetingScreen = document.getElementById('greeting-screen');
    const startBtn = document.getElementById('start-btn');
    const backBtn = document.getElementById('back-btn');
    const nameInput = document.getElementById('user-name');
    const personalGreeting = document.getElementById('personal-greeting');
    const canvas = document.getElementById('flower-canvas');
    const ctx = canvas.getContext('2d');

    let animationId;
    let petals = [];

    // Navigation
    startBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            personalGreeting.textContent = `С 8 Марта, ${name}!`;
            transitionToScreen(greetingScreen);
            startPetalAnimation();
        } else {
            nameInput.style.borderColor = 'red';
            setTimeout(() => nameInput.style.borderColor = '', 1000);
        }
    });

    backBtn.addEventListener('click', () => {
        transitionToScreen(inputScreen);
        stopPetalAnimation();
    });

    function transitionToScreen(nextScreen) {
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            s.style.display = 'none';
        });
        nextScreen.style.display = 'block';
        setTimeout(() => nextScreen.classList.add('active'), 50);
    }

    // Petal Animation
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    const petalImages = [
        '🌸', '🌹', '🌺', '🌷', '✨'
    ];

    class Petal {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 20 + 20;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 1.5 + 0.5;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = Math.random() * 0.05 - 0.025;
            this.emoji = petalImages[Math.floor(Math.random() * petalImages.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            if (this.y > canvas.height + 20) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.font = `${this.size}px serif`;
            ctx.fillText(this.emoji, -this.size/2, this.size/2);
            ctx.restore();
        }
    }

    function startPetalAnimation() {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        petals = Array.from({ length: 40 }, () => new Petal());
        animate();
    }

    function stopPetalAnimation() {
        window.removeEventListener('resize', resizeCanvas);
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(p => {
            p.update();
            p.draw();
        });
        animationId = requestAnimationFrame(animate);
    }
});