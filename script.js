// CyberCop OSINT System Logic

document.addEventListener('DOMContentLoaded', () => {
    initThreeJSBackground();
    initTypingEffect();
    initVanillaTilt();
});

/* =======================================
   1. Three.js 3D Background (Cyber Particles & Grid)
   ======================================= */
function initThreeJSBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050a10, 0.002);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    camera.position.y = 10;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Particle System (Stars/Data nodes)
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 2000;
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.15,
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particleMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleMesh);

    // Wireframe Grid (Holographic Floor)
    const gridGeometry = new THREE.PlaneGeometry(200, 200, 40, 40);
    const gridMaterial = new THREE.MeshBasicMaterial({
        color: 0xb026ff,
        wireframe: true,
        transparent: true,
        opacity: 0.15
    });

    const grid = new THREE.Mesh(gridGeometry, gridMaterial);
    grid.rotation.x = -Math.PI / 2;
    grid.position.y = -10;
    scene.add(grid);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Rotate particles slowly
        particleMesh.rotation.y = elapsedTime * 0.05;
        particleMesh.rotation.x = elapsedTime * 0.02;

        // Move grid
        grid.position.z = (elapsedTime * 2) % 5; // create infinite scrolling effect

        // Mouse Parallax effect
        camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 5 + 10 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* =======================================
   2. Typing Animation
   ======================================= */
function initTypingEffect() {
    const subtitleEl = document.getElementById('subtitle-text');
    if (!subtitleEl) return;

    const text = "Next-Gen Intelligence Gathering Platform";
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            subtitleEl.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    // Delay start slightly
    setTimeout(typeWriter, 500);
}

/* =======================================
   3. Vanilla Tilt Setup (Insurance)
   ======================================= */
function initVanillaTilt() {
    // VanillaTilt auto-binds to elements with data-tilt.
    // This is just to ensure any dynamically generated ones are also bound if we had them.
}

/* =======================================
   4. Toast Notification System
   ======================================= */
window.showToast = function(message, type = 'default') {
    const container = document.getElementById('toast-container');
    if (!container) return; // Silent fail if container missing

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;

    container.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Animate out
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
};

/* =======================================
   5. Tool Logic (Exported globally for inline calls)
   ======================================= */

// IP Lookup
window.handleIPScan = function(event) {
    event.preventDefault();
    const input = document.getElementById('ipInput').value.trim();
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/; // Basic IPv4 validation
    
    if (!input) {
        showToast('Please enter an IP Address', 'error');
        return;
    }
    if (!ipRegex.test(input)) {
        showToast('Invalid IP Address format', 'error');
        return;
    }

    showToast('Initializing IP Trace...', 'success');
    
    // Simulate Data Scanning Animation delay
    const btn = event.target.querySelector('button') || event.target;
    const oldText = btn.innerText;
    btn.innerText = "SCANNING...";
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        window.location.href = `https://ipinfo.io/${input}`;
    }, 1500);
};

// DNS Lookup
window.handleDNSScan = function(event) {
    event.preventDefault();
    const input = document.getElementById('dnsInput').value.trim();
    // Basic domain validation
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+$/;
    
    if (!input) {
        showToast('Please enter a Domain Name', 'error');
        return;
    }
    if (!domainRegex.test(input)) {
        showToast('Invalid Domain format (e.g., example.com)', 'error');
        return;
    }

    showToast('Extracting Domain Records...', 'success');
    
    const btn = event.submitter || event.target.querySelector('button') || event.target;
    btn.innerText = "SCANNING...";
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        window.location.href = `https://dnschecker.org/#A/${input}`;
    }, 1500);
};

// Email Lookup
window.handleEmailScan = function(event) {
    event.preventDefault();
    const input = document.getElementById('emailInput').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!input) {
        showToast('Please enter an Email Address', 'error');
        return;
    }
    if (!emailRegex.test(input)) {
        showToast('Invalid Email format', 'error');
        return;
    }

    showToast('Verifying Email Target...', 'success');
    
    const btn = event.submitter || event.target.querySelector('button') || event.target;
    btn.innerText = "SCANNING...";
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        window.location.href = `https://hunter.io/email-verifier/${input}`;
    }, 1500);
};

// Username Lookup
window.handleUserScan = function(event) {
    event.preventDefault();
    const input = document.getElementById('userInput').value.trim();
    
    if (!input) {
        showToast('Please enter a Username', 'error');
        return;
    }
    if (input.length < 2) {
        showToast('Username too short', 'error');
        return;
    }

    showToast('Cross-referencing Handles...', 'success');
    
    const btn = event.submitter || event.target.querySelector('button') || event.target;
    btn.innerText = "SCANNING...";
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
        // Falling back to WhatsMyName as namechk frequently blocks direct URL queries
        window.location.href = `https://whatsmyname.app/?q=${input}`;
    }, 1500);
};
