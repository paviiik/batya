/* ============================================
   PREMIUM BIRTHDAY — SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Three.js: Gold Particles Background ---
    initParticles();

    // --- Navigation scroll effect ---
    initNav();

    // --- Smooth scroll for nav links ---
    initSmoothScroll();

    // --- Reveal on scroll ---
    initReveal();

    // --- Video play buttons ---
    initVideos();

});


// ==========================================
// THREE.JS — GOLDEN PARTICLES
// ==========================================
function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 30;

    // Particles
    const particleCount = 300;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const opacities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 80;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
        sizes[i] = Math.random() * 2 + 0.5;
        opacities[i] = Math.random() * 0.6 + 0.2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

    const material = new THREE.PointsMaterial({
        color: 0xc9a84c,
        size: 0.15,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Secondary layer — larger, softer particles
    const particleCount2 = 80;
    const positions2 = new Float32Array(particleCount2 * 3);

    for (let i = 0; i < particleCount2; i++) {
        positions2[i * 3]     = (Math.random() - 0.5) * 60;
        positions2[i * 3 + 1] = (Math.random() - 0.5) * 60;
        positions2[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }

    const geometry2 = new THREE.BufferGeometry();
    geometry2.setAttribute('position', new THREE.BufferAttribute(positions2, 3));

    const material2 = new THREE.PointsMaterial({
        color: 0xe2c97e,
        size: 0.3,
        transparent: true,
        opacity: 0.25,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles2 = new THREE.Points(geometry2, material2);
    scene.add(particles2);

    // Mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Scroll-based parallax
    let scrollY = 0;
    window.addEventListener('scroll', () => {
        scrollY = window.pageYOffset;
    });

    // Animation loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        // Smooth mouse follow
        targetX += (mouseX - targetX) * 0.02;
        targetY += (mouseY - targetY) * 0.02;

        // Rotate particles
        particles.rotation.y = elapsed * 0.03 + targetX * 0.1;
        particles.rotation.x = targetY * 0.05;

        particles2.rotation.y = elapsed * 0.02 - targetX * 0.05;
        particles2.rotation.x = -targetY * 0.03;

        // Scroll parallax
        const scrollFactor = scrollY * 0.0003;
        camera.position.y = -scrollFactor * 5;
        particles.position.y = -scrollFactor * 2;
        particles2.position.y = -scrollFactor * 3;

        // Gentle particle drift
        const posArray = geometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
            posArray[i * 3 + 1] += Math.sin(elapsed * 0.3 + i) * 0.003;
        }
        geometry.attributes.position.needsUpdate = true;

        const posArray2 = geometry2.attributes.position.array;
        for (let i = 0; i < particleCount2; i++) {
            posArray2[i * 3 + 1] += Math.cos(elapsed * 0.2 + i) * 0.005;
        }
        geometry2.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
    }

    animate();

    // Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}


// ==========================================
// NAVIGATION — Scroll Effect
// ==========================================
function initNav() {
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}


// ==========================================
// SMOOTH SCROLL
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}


// ==========================================
// REVEAL ON SCROLL — Intersection Observer
// ==========================================
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger delay for sibling elements
                    const siblings = entry.target.parentElement.querySelectorAll('.reveal');
                    let delay = 0;
                    siblings.forEach((sib, i) => {
                        if (sib === entry.target) {
                            delay = i * 120;
                        }
                    });

                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    reveals.forEach(el => observer.observe(el));
}


// ==========================================
// VIDEO PLAY BUTTONS
// ==========================================
function initVideos() {
    document.querySelectorAll('.video-card').forEach(card => {
        const wrapper = card.querySelector('.video-card-wrapper');
        const video = card.querySelector('.video-card-video');
        const playBtn = card.querySelector('.video-card-play');

        wrapper.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                playBtn.style.opacity = '0';
                playBtn.style.pointerEvents = 'none';
            } else {
                video.pause();
                playBtn.style.opacity = '1';
                playBtn.style.pointerEvents = 'auto';
            }
        });

        video.addEventListener('ended', () => {
            playBtn.style.opacity = '1';
            playBtn.style.pointerEvents = 'auto';
        });
    });
}