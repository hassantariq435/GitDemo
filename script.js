document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => preloader.style.visibility = 'hidden', 1000);
            }, 2000);
        });
    }

    // --- Custom Cursor Logic ---
    const cursor = document.getElementById('magicCursor');
    const follower = document.getElementById('cursorFollower');
    let mouseX = 0, mouseY = 0;
    let ballX = 0, ballY = 0;

    if (cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX - 5 + 'px';
            cursor.style.top = mouseY - 5 + 'px';

            // Create sparkle trail
            if (Math.random() > 0.85) {
                createSparkle(mouseX, mouseY);
            }
        });

        function createSparkle(x, y) {
            const sparkle = document.createElement('div');
            sparkle.className = 'cursor-trail';
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 800);
        }

        function animateFollower() {
            let distX = mouseX - ballX;
            let distY = mouseY - ballY;
            ballX = ballX + (distX * 0.1);
            ballY = ballY + (distY * 0.1);
            follower.style.left = ballX - 15 + 'px';
            follower.style.top = ballY - 15 + 'px';
            requestAnimationFrame(animateFollower);
        }
        animateFollower();
    }

    // --- Canvas Floating Hearts Background ---
    const canvas = document.getElementById('heartCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let hearts = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Heart {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + Math.random() * 100;
                this.size = Math.random() * 15 + 8;
                this.speed = Math.random() * 0.8 + 0.4;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.swing = Math.random() * 2;
                this.swingSpeed = Math.random() * 0.02;
                this.angle = Math.random() * Math.PI * 2;
            }
            update() {
                this.y -= this.speed;
                this.angle += this.swingSpeed;
                this.x += Math.sin(this.angle) * this.swing;
                if (this.y < -this.size) this.reset();
            }
            draw() {
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = '#ffafbd';
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#ffafbd';
                ctx.beginPath();
                const topCurveHeight = this.size * 0.3;
                ctx.moveTo(this.x, this.y + topCurveHeight);
                ctx.bezierCurveTo(this.x, this.y, this.x - this.size / 2, this.y, this.x - this.size / 2, this.y + topCurveHeight);
                ctx.bezierCurveTo(this.x - this.size / 2, this.y + (this.size + topCurveHeight) / 2, this.x, this.y + (this.size + topCurveHeight) / 2, this.x, this.y + this.size);
                ctx.bezierCurveTo(this.x, this.y + (this.size + topCurveHeight) / 2, this.x + this.size / 2, this.y + (this.size + topCurveHeight) / 2, this.x + this.size / 2, this.y + topCurveHeight);
                ctx.bezierCurveTo(this.x + this.size / 2, this.y, this.x, this.y, this.x, this.y + topCurveHeight);
                ctx.fill();
            }
        }

        function initHearts() {
            hearts = [];
            for (let i = 0; i < 40; i++) {
                hearts.push(new Heart());
            }
        }
        initHearts();

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            hearts.forEach(heart => {
                heart.update();
                heart.draw();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // --- Countdown Timer ---
    const targetDate = new Date('February 14, 2026 00:00:00').getTime();
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl && hoursEl && minutesEl && secondsEl) {
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.innerText = String(Math.max(0, days)).padStart(2, '0');
            hoursEl.innerText = String(Math.max(0, hours)).padStart(2, '0');
            minutesEl.innerText = String(Math.max(0, minutes)).padStart(2, '0');
            secondsEl.innerText = String(Math.max(0, seconds)).padStart(2, '0');

            if (distance < 0) {
                clearInterval(timerInterval);
                document.querySelector('.timer-container').innerHTML = "<h1 style='color: var(--rose-gold);'>Happy Valentine's Day! ❤️</h1>";
            }
        }

        const timerInterval = setInterval(updateCountdown, 1000);
        updateCountdown();
    }

    // --- Fade-in on Scroll Observer ---
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // --- Proposal Section: Disappearing NO Button ---
    const noBtn = document.getElementById('noBtn');
    if (noBtn) {
        noBtn.addEventListener('mouseenter', () => {
            noBtn.style.opacity = '0';
            noBtn.style.pointerEvents = 'none';
            noBtn.style.transform = 'scale(0.5)';

            setTimeout(() => {
                const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 100) + 50;
                const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 100) + 50;
                noBtn.style.position = 'fixed';
                noBtn.style.left = `${x}px`;
                noBtn.style.top = `${y}px`;
                noBtn.style.opacity = '1';
                noBtn.style.pointerEvents = 'auto';
                noBtn.style.transform = 'scale(1)';
            }, 400);
        });
    }

    // --- Proposal Section: YES Button Celebration ---
    const yesBtn = document.getElementById('yesBtn');
    const successOverlay = document.getElementById('successOverlay');

    if (yesBtn && successOverlay) {
        yesBtn.addEventListener('click', () => {
            successOverlay.classList.remove('hidden');

            // Celebration Sound (Optional external sound)
            const celebrationAudio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-bright-shamisen-victory-fanfare-161.mp3');
            celebrationAudio.play().catch(() => console.log("Sound autoplay blocked"));

            // Grand Confetti Explosion
            const duration = 15 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 35, spread: 360, ticks: 100, zIndex: 3000 };

            const randomInRange = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(() => {
                const timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) return clearInterval(interval);

                const particleCount = 60 * (timeLeft / duration);
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.4), y: Math.random() - 0.2 } });
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.6, 0.9), y: Math.random() - 0.2 } });
            }, 300);
        });
    }
});
