/* CyberCop OSINT V2 - Core Application Logic */

const App = {
    init() {
        this.initThreeJS();
        this.initAuthSystem();
        this.checkAuth();
        this.initUI();
    },

    // --- 1. Authenticaton System (LocalStorage Mock DB) ---
    initAuthSystem() {
        // --- Seed Default Accounts ---
        let existingUsers = JSON.parse(localStorage.getItem('cc_users')) || [];
        if (existingUsers.length === 0) {
            existingUsers.push({ username: 'AdminMaster', email: 'admin@cybercop', password: btoa('ADMIN123'), joinDate: new Date().toISOString() });
            existingUsers.push({ username: 'OperatorX', email: 'user@cybercop', password: btoa('USER123'), joinDate: new Date().toISOString() });
            existingUsers.push({ username: 'CYBER', email: 'cyber@gmail.com', password: btoa('Cyber1'), joinDate: new Date().toISOString() });
            localStorage.setItem('cc_users', JSON.stringify(existingUsers));
        } else {
            // Ensure CYBER exists even if others were already seeded
            if (!existingUsers.find(u => u.username === 'CYBER')) {
                existingUsers.push({ username: 'CYBER', email: 'cyber@gmail.com', password: btoa('Cyber1'), joinDate: new Date().toISOString() });
                localStorage.setItem('cc_users', JSON.stringify(existingUsers));
            } else {
                // Update email to cyber@gmail.com if it exists
                let cyberUser = existingUsers.find(u => u.username === 'CYBER');
                if (cyberUser.email !== 'cyber@gmail.com') {
                    cyberUser.email = 'cyber@gmail.com';
                    localStorage.setItem('cc_users', JSON.stringify(existingUsers));
                }
            }
        }

        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const logoutBtn = document.getElementById('logout-btn');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const identifier = document.getElementById('l-email').value.trim();
                const pass = document.getElementById('l-pass').value;

                const users = JSON.parse(localStorage.getItem('cc_users')) || [];
                const user = users.find(u => (u.email === identifier || u.username === identifier) && u.password === btoa(pass));

                if (user) {
                    localStorage.setItem('cc_session', JSON.stringify({ email: user.email, username: user.username }));
                    this.showToast('Authentication Successful. Initializing Secure Session...', 'success');
                    setTimeout(() => window.location.href = 'dashboard.html', 1500);
                } else {
                    this.showToast('Invalid Clearance Credentials.', 'error');
                }
            });
        }

        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = document.getElementById('r-user').value.trim();
                const email = document.getElementById('r-email').value.trim();
                const pass = document.getElementById('r-pass').value;

                let users = JSON.parse(localStorage.getItem('cc_users')) || [];
                if (users.find(u => u.email === email)) {
                    this.showToast('Identity already registered in system.', 'error');
                    return;
                }

                users.push({ username, email, password: btoa(pass), joinDate: new Date().toISOString() });
                localStorage.setItem('cc_users', JSON.stringify(users));

                // Auto login
                localStorage.setItem('cc_session', JSON.stringify({ email, username }));
                this.showToast('Identity Registered. Initializing Dashboard...', 'success');
                setTimeout(() => window.location.href = 'dashboard.html', 1500);
            });
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('cc_session');
                window.location.href = 'index.html';
            });
        }
    },

    checkAuth() {
        const session = JSON.parse(localStorage.getItem('cc_session'));
        const path = window.location.pathname;

        if (!session) {
            if (path.includes('dashboard.html') || path.includes('tool.html')) {
                window.location.href = 'auth.html'; // Protect secure routes
            }
        } else {
            if (path.includes('auth.html') || (path.endsWith('index.html') && !path.includes('index.html#'))) {
                // If logged in, redirect to dashboard if on auth or index root
            }
            // Populate user UI
            const userNames = document.querySelectorAll('.dynamic-username');
            userNames.forEach(el => el.innerText = session.username);
        }
    },

    // --- 2. Tracking System (User History) ---
    trackQuery(toolId, query, status = 'Success') {
        const session = JSON.parse(localStorage.getItem('cc_session'));
        if (!session) return;

        let history = JSON.parse(localStorage.getItem('cc_history')) || [];
        const toolParams = OSINT_TOOLS.find(t => t.id === toolId);

        history.unshift({
            email: session.email,
            toolName: toolParams ? toolParams.name : toolId,
            query: query,
            timestamp: new Date().toISOString(),
            status: status
        });

        // Keep last 100 max
        if (history.length > 100) history = history.slice(0, 100);
        localStorage.setItem('cc_history', JSON.stringify(history));
    },

    getHistory() {
        const session = JSON.parse(localStorage.getItem('cc_session'));
        if (!session) return [];
        const history = JSON.parse(localStorage.getItem('cc_history')) || [];
        return history.filter(h => h.email === session.email);
    },

    // --- 3. UI Logic ---
    initUI() {
        // Form Toggle in Auth
        const toggleLinks = document.querySelectorAll('.toggle-auth');
        toggleLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('login-box').classList.toggle('hidden');
                document.getElementById('register-box').classList.toggle('hidden');
            });
        });

        // Typing Effect
        const typeEl = document.getElementById('typing-fx');
        if (typeEl) {
            const text = typeEl.getAttribute('data-text');
            let i = 0;
            typeEl.innerText = '';
            const typeWriter = () => {
                if (i < text.length) {
                    typeEl.innerText += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            setTimeout(typeWriter, 800);
        }

        // Vanilla Tilt initialization
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
                max: 15,
                speed: 400,
                glare: true,
                "max-glare": 0.2,
            });
        }
    },

    showToast(message, type = 'default') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span class="icon">${type === 'error' ? '⚠️' : '✅'}</span> ${message}`;

        container.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // --- 4. Three.js Background Experience ---
    initThreeJS() {
        const canvas = document.getElementById('bg-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050a10, 0.002);

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 40;
        camera.position.y = 5;

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);

        // Core Cyber Sphere
        const sphereGeo = new THREE.IcosahedronGeometry(12, 2);
        const sphereMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true, transparent: true, opacity: 0.15 });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        scene.add(sphere);

        // Particles
        const particleGeometry = new THREE.BufferGeometry();
        const particleCount = 1500;
        const posArray = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 150;
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particleMaterial = new THREE.PointsMaterial({
            size: 0.2,
            color: 0xb026ff,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        const particleMesh = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particleMesh);

        // Mouse Parallax
        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
            mouseY = -(event.clientY / window.innerHeight - 0.5) * 2;
        });

        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const delta = clock.getDelta();

            sphere.rotation.y += 0.2 * delta;
            sphere.rotation.x += 0.1 * delta;

            particleMesh.rotation.y = clock.getElapsedTime() * 0.05;

            // Smooth camera follow
            camera.position.x += (mouseX * 8 - camera.position.x) * 0.05;
            camera.position.y += (mouseY * 8 + 5 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
