(() => {
    const viewport = document.getElementById('stage3dViewport');
    const room = document.getElementById('stage3dRoom');
    const spotlight = document.getElementById('stage3dSpotlight');
    const img = document.getElementById('stage3dImage');
    const label = document.getElementById('activeWallLabel');
    const buttons = document.querySelectorAll('#wallSwitcher [data-wall]');

    if (!viewport || !room || !img) return;

    let rotX = 0;
    let rotY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let idleTime = 0;

    const applyTransform = () => {
        const idleY = Math.sin(idleTime) * 4;
        room.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${(rotY + idleY).toFixed(2)}deg) translateZ(24px)`;
    };

    viewport.addEventListener('pointerdown', (e) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
        dragging = false;
    });

    viewport.addEventListener('pointermove', (e) => {
        const r = viewport.getBoundingClientRect();
        const nx = (e.clientX - r.left) / (r.width || 1);
        const ny = (e.clientY - r.top) / (r.height || 1);

        if (spotlight) {
            spotlight.style.setProperty('--lx', `${(nx * 100).toFixed(1)}%`);
            spotlight.style.setProperty('--ly', `${(ny * 100).toFixed(1)}%`);
        }

        if (dragging) {
            rotY = Math.max(-28, Math.min(28, rotY + (e.clientX - lastX) * 0.35));
            rotX = Math.max(-18, Math.min(18, rotX - (e.clientY - lastY) * 0.25));
            lastX = e.clientX;
            lastY = e.clientY;
        } else {
            rotY = (nx - 0.5) * 24;
            rotX = (0.5 - ny) * 14;
        }
        applyTransform();
    });

    viewport.addEventListener('pointerleave', () => {
        if (!dragging) {
            rotX = 0;
            rotY = 0;
            applyTransform();
        }
    });

    const setWall = (src, fallback, title) => {
        img.onerror = () => {
            img.onerror = null;
            if (fallback) img.src = fallback;
        };
        img.src = src;
        if (label && title) label.textContent = `Active Design: ${title}`;
    };

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            setWall(btn.dataset.wall, btn.dataset.fallback, btn.dataset.title);
        });
    });

    const first = buttons[0];
    if (first) setWall(first.dataset.wall, first.dataset.fallback, first.dataset.title);

    const tick = () => {
        idleTime += 0.015;
        if (!dragging) applyTransform();
        requestAnimationFrame(tick);
    };
    tick();

    // Subtle 3D tilt on product & gallery cards
    document.querySelectorAll('.service-card, .gallery-item').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
            const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
            card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();
s