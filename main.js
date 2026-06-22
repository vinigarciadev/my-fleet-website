document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. SCROLL EFFECT FOR HEADER
    // ==========================================
    const header = document.getElementById('main-header');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ==========================================
    // 2. HERO REVEAL ANIMATION
    // ==========================================
    // 2. HERO REVEAL ANIMATION
    // ==========================================
    const initHeroReveal = () => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const eyebrow = document.getElementById('hero-eyebrow');
        const titleLines = document.querySelectorAll('.hero-title-line');
        const counterpoint = document.getElementById('hero-counterpoint');
        const description = document.getElementById('hero-description');
        const actions = document.getElementById('hero-actions');
        const footer = document.getElementById('hero-footer');
        const widget = document.getElementById('hero-widget');

        if (prefersReduced) {
            // Show everything immediately
            [eyebrow, counterpoint, description, actions, footer, widget].forEach(el => {
                if (el) el.classList.add('is-visible');
            });
            titleLines.forEach(line => line.classList.add('line-revealed'));
            return;
        }

        // Sequence: eyebrow → title lines → counterpoint → desc+actions → footer → widget
        if (eyebrow) {
            setTimeout(() => eyebrow.classList.add('is-visible'), 100);
        }

        titleLines.forEach((line) => {
            setTimeout(() => line.classList.add('line-revealed'), 50);
        });

        if (counterpoint) {
            setTimeout(() => counterpoint.classList.add('is-visible'), 50);
        }
        if (description) {
            setTimeout(() => description.classList.add('is-visible'), 50);
        }
        if (actions) {
            setTimeout(() => actions.classList.add('is-visible'), 50);
        }
        if (widget) {
            setTimeout(() => widget.classList.add('is-visible'), 300);
        }
        if (footer) {
            setTimeout(() => footer.classList.add('is-visible'), 50);
        }
    };

    initHeroReveal();

    // ==========================================
    // 2F. HERO TELEMETRY WIDGET LIVE ANIMATION
    // ==========================================
    const initHeroTelemetry = () => {
        const connectedCountEl = document.getElementById('hero-connected-count');
        const reqSecEl = document.getElementById('hero-req-sec');
        const eventFeedEl = document.getElementById('hero-event-feed');
        const latencyBars = document.querySelectorAll('#hero-latency-bars span');
        const sparklinePath = document.getElementById('hero-sparkline-path');

        if (!connectedCountEl) return;

        // Animate connected count
        let count = 1482;
        setInterval(() => {
            count += Math.floor(Math.random() * 3) - 1; // +1, 0, -1
            if (count < 1478) count = 1478;
            if (count > 1488) count = 1488;
            connectedCountEl.textContent = count.toLocaleString('pt-BR');
        }, 2500);

        // Animate requests/sec
        setInterval(() => {
            const reqs = 835 + Math.floor(Math.random() * 20);
            if (reqSecEl) reqSecEl.textContent = `${reqs}/s`;
        }, 1500);

        // Animate latency bars
        setInterval(() => {
            latencyBars.forEach(bar => {
                if (Math.random() > 0.4) {
                    bar.classList.add('active');
                } else {
                    bar.classList.remove('active');
                }
                // randomize height
                const h = 20 + Math.floor(Math.random() * 70);
                bar.style.height = `${h}%`;
            });
        }, 800);

        // Animate sparkline path slightly
        const points = [25, 10, 20, 5, 22, 10];
        setInterval(() => {
            const newPoints = points.map(p => p + (Math.floor(Math.random() * 6) - 3));
            if (sparklinePath) {
                sparklinePath.setAttribute('d', `M0,${newPoints[0]} Q15,${newPoints[1]} 30,${newPoints[2]} T60,${newPoints[3]} T90,${newPoints[4]} T100,${newPoints[5]}`);
            }
        }, 1000);

        // Real-time Event Feed log simulator
        const vehicles = ['VEIC-02', 'VEIC-08', 'VEIC-14', 'FROTA-A', 'FROTA-C', 'VEIC-21', 'VEIC-35'];
        const statuses = [
            'Transmissão OK',
            'Ignição Ligada',
            'Ignição Desligada',
            'Entrada de Cerca',
            'Saída de Cerca',
            'Alerta: Excesso Vel.',
            'Comando Enviado'
        ];

        setInterval(() => {
            const now = new Date();
            const timeStr = now.toTimeString().split(' ')[0];
            const v = vehicles[Math.floor(Math.random() * vehicles.length)];
            const s = statuses[Math.floor(Math.random() * statuses.length)];

            const newItem = document.createElement('div');
            newItem.className = 'feed-item';
            newItem.innerHTML = `<span class="feed-time">${timeStr}</span><span class="feed-desc">${v} // ${s}</span>`;

            if (eventFeedEl) {
                eventFeedEl.insertBefore(newItem, eventFeedEl.firstChild);
                if (eventFeedEl.children.length > 3) {
                    eventFeedEl.lastChild.remove();
                }
            }
        }, 4000);
    };

    initHeroTelemetry();

    // ==========================================
    // 2B. HERO ROUTE SVG ANIMATION
    // ==========================================
    const initHeroRoute = () => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const routePath = document.getElementById('hero-route-path');
        const dot = document.getElementById('hero-route-dot');
        const nodes = [
            document.getElementById('hero-node-1'),
            document.getElementById('hero-node-2'),
            document.getElementById('hero-node-3'),
            document.getElementById('hero-node-4'),
        ];
        const labels = [
            document.getElementById('hero-label-1'),
            document.getElementById('hero-label-2'),
            document.getElementById('hero-label-3'),
            document.getElementById('hero-label-4'),
        ];

        if (!routePath || !dot) return;

        // Animate stroke drawing
        const pathLength = routePath.getTotalLength ? routePath.getTotalLength() : 2000;
        routePath.style.strokeDasharray = pathLength;
        routePath.style.strokeDashoffset = pathLength;

        if (prefersReduced) {
            routePath.style.strokeDashoffset = 0;
            routePath.classList.add('route-drawn');
            nodes.forEach(n => { if (n) n.classList.add('node-visible'); });
            labels.forEach(l => { if (l) l.classList.add('label-visible'); });
            if (dot) dot.classList.add('dot-visible');
            return;
        }

        // Draw route after a short delay
        setTimeout(() => {
            routePath.classList.add('route-drawn');
            // Animate using CSS transition on stroke-dashoffset
            routePath.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(0.4, 0, 0.2, 1)';
            routePath.style.strokeDashoffset = 0;

            // Reveal labels and nodes progressively
            nodes.forEach((node, i) => {
                setTimeout(() => {
                    if (node) node.classList.add('node-visible');
                    if (labels[i]) labels[i].classList.add('label-visible');
                }, 400 + i * 500);
            });

            // Start the travelling dot after route is drawn
            setTimeout(() => startTravellingDot(routePath, dot, nodes), 2400);
        }, 300);

        // Node pulse positions as path lengths (approximate fractions)
        const nodeFractions = [0, 0.28, 0.56, 1.0];

        const startTravellingDot = (path, dotEl, nodeEls) => {
            if (!path || !dotEl) return;
            const totalLength = path.getTotalLength ? path.getTotalLength() : 2000;
            const duration = 10000; // 10 seconds
            let startTime = null;
            let lastPulsedNode = -1;
            let animId;

            dotEl.classList.add('dot-visible');

            const step = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const elapsed = timestamp - startTime;
                const progress = (elapsed % duration) / duration;

                try {
                    const point = path.getPointAtLength(progress * totalLength);
                    dotEl.setAttribute('cx', point.x);
                    dotEl.setAttribute('cy', point.y);
                } catch (e) {
                    // ignore
                }

                // Check which node the dot is near
                const nodeIdx = nodeFractions.findIndex((frac, i) => {
                    return Math.abs(progress - frac) < 0.04;
                });

                if (nodeIdx !== -1 && nodeIdx !== lastPulsedNode) {
                    lastPulsedNode = nodeIdx;
                    const nodeEl = nodeEls[nodeIdx];
                    if (nodeEl) {
                        nodeEl.classList.remove('node-pulse');
                        // Force reflow to restart animation
                        void nodeEl.offsetWidth;
                        nodeEl.classList.add('node-pulse');
                        setTimeout(() => nodeEl.classList.remove('node-pulse'), 700);
                    }
                }

                // Reset last pulsed node when looping
                if (progress < 0.03) lastPulsedNode = -1;

                animId = requestAnimationFrame(step);
            };

            animId = requestAnimationFrame(step);

            // Pause when hero not visible
            const heroSection = document.getElementById('hero');
            if (heroSection) {
                const obs = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) {
                            cancelAnimationFrame(animId);
                        } else {
                            startTime = null;
                            animId = requestAnimationFrame(step);
                        }
                    });
                }, { threshold: 0.1 });
                obs.observe(heroSection);
            }
        };
    };

    initHeroRoute();

    // ==========================================
    // 2C. HERO PARALLAX (mouse)
    // ==========================================
    const initHeroParallax = () => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isTouchDevice = window.matchMedia('(hover: none)').matches;
        if (prefersReduced || isTouchDevice) return;

        const routeSvg = document.getElementById('hero-route-svg');
        const glow = document.querySelector('.hero-section .hero-glow');

        let targetMouseX = 0;
        let targetMouseY = 0;
        let currentMouseX = 0;
        let currentMouseY = 0;
        let ticking = false;

        const heroEl = document.getElementById('hero');
        if (!heroEl) return;

        window.addEventListener('mousemove', (e) => {
            const rect = heroEl.getBoundingClientRect();
            if (e.clientY > rect.bottom || e.clientY < rect.top) return;
            // Normalize to -1..1
            targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        const animate = () => {
            // Smooth interpolation
            currentMouseX += (targetMouseX - currentMouseX) * 0.06;
            currentMouseY += (targetMouseY - currentMouseY) * 0.06;

            if (routeSvg) {
                routeSvg.style.transform = `translate(${currentMouseX * 5}px, ${currentMouseY * 5}px)`;
            }
            if (glow) {
                glow.style.transform = `translate(${currentMouseX * 8}px, ${currentMouseY * 8}px)`;
            }

            requestAnimationFrame(animate);
        };

        animate();
    };

    initHeroParallax();

    // ==========================================
    // 2D. HERO SCROLL EFFECT
    // ==========================================
    const initHeroScrollEffect = () => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const heroEl = document.getElementById('hero');
        const heroMain = heroEl ? heroEl.querySelector('.hero-main') : null;
        const routeSvg = document.getElementById('hero-route-svg');

        if (!heroEl || !heroMain) return;

        let lastScrollY = -1;
        let rafScheduled = false;

        const applyScrollEffect = () => {
            const scrollY = window.scrollY;
            if (scrollY === lastScrollY) { rafScheduled = false; return; }
            lastScrollY = scrollY;

            const heroHeight = heroEl.offsetHeight;
            const progress = Math.min(scrollY / heroHeight, 1);

            if (progress > 0) {
                const translateY = -progress * 40;
                const scale = 1 - progress * 0.04;
                heroMain.style.transform = `translateY(${translateY}px) scale(${scale})`;
                heroMain.style.opacity = Math.max(1 - progress * 1.5, 0);
            } else {
                heroMain.style.transform = '';
                heroMain.style.opacity = '';
            }

            if (routeSvg) {
                routeSvg.style.opacity = Math.max(1 - progress * 3, 0.05);
            }

            rafScheduled = false;
        };

        window.addEventListener('scroll', () => {
            if (!rafScheduled) {
                rafScheduled = true;
                requestAnimationFrame(applyScrollEffect);
            }
        }, { passive: true });
    };

    initHeroScrollEffect();

    // ==========================================
    // 2E. FINAL CTA CANVAS (kept intact)
    // ==========================================
    const initParticlesCanvas = (canvasId, convergeToCenter = false) => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;

        const particles = [];
        const routes = [];
        const particleCount = 15;
        const routeCount = 6;

        window.addEventListener('resize', () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        });

        for (let i = 0; i < routeCount; i++) {
            const points = [];
            let currentX = Math.random() * width;
            let currentY = Math.random() * height;
            points.push({ x: currentX, y: currentY });
            const segmentCount = 3 + Math.floor(Math.random() * 3);
            for (let j = 0; j < segmentCount; j++) {
                currentX += (Math.random() - 0.5) * (width * 0.4);
                currentY += (Math.random() - 0.5) * (height * 0.4);
                currentX = Math.max(0, Math.min(width, currentX));
                currentY = Math.max(0, Math.min(height, currentY));
                points.push({ x: currentX, y: currentY });
            }
            routes.push(points);
        }

        for (let i = 0; i < particleCount; i++) {
            const routeIdx = Math.floor(Math.random() * routes.length);
            particles.push({
                routeIdx,
                currentSegment: 0,
                progress: Math.random(),
                speed: 0.0005 + Math.random() * 0.001,
                size: 2 + Math.random() * 3,
                pulse: Math.random() * Math.PI,
                pulseSpeed: 0.05 + Math.random() * 0.05
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.03)';
            ctx.lineWidth = 1;
            routes.forEach(route => {
                ctx.beginPath();
                ctx.moveTo(route[0].x, route[0].y);
                for (let i = 1; i < route.length; i++) ctx.lineTo(route[i].x, route[i].y);
                ctx.stroke();
            });

            particles.forEach(p => {
                const route = routes[p.routeIdx];
                if (!route || route.length < 2) return;
                p.progress += p.speed;
                if (p.progress >= 1) {
                    p.progress = 0;
                    p.currentSegment = (p.currentSegment + 1) % (route.length - 1);
                }
                const startNode = route[p.currentSegment];
                const endNode = route[(p.currentSegment + 1) % route.length];
                if (!startNode || !endNode) return;
                let targetX = startNode.x + (endNode.x - startNode.x) * p.progress;
                let targetY = startNode.y + (endNode.y - startNode.y) * p.progress;
                if (convergeToCenter) {
                    const centerX = width / 2;
                    const centerY = height / 2;
                    const dx = centerX - targetX;
                    const dy = centerY - targetY;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist > 50) {
                        targetX += (dx / dist) * 20 * (1 - dist / Math.max(width, height));
                        targetY += (dy / dist) * 20 * (1 - dist / Math.max(width, height));
                    }
                }
                p.pulse += p.pulseSpeed;
                const glowSize = p.size + Math.sin(p.pulse) * 3;
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(0, 240, 255, 0.6)';
                ctx.fillStyle = 'rgba(0, 240, 255, 0.9)';
                ctx.beginPath();
                ctx.arc(targetX, targetY, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
                ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(targetX, targetY, glowSize * 2, 0, Math.PI * 2);
                ctx.stroke();
            });

            requestAnimationFrame(animate);
        };

        animate();
    };

    initParticlesCanvas('final-cta-canvas', true);


    // ==========================================
    // 2B. MANIFESTO PARALLAX PARTICLES CANVAS
    // ==========================================
    const initManifestoCanvas = () => {
        const canvas = document.getElementById('manifesto-particles-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;

        const dots = [];
        const dotCount = 45;

        // Handle resizing
        window.addEventListener('resize', () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        });

        // Create random faint data points
        for (let i = 0; i < dotCount; i++) {
            dots.push({
                x: Math.random() * width,
                y: Math.random() * height,
                speedY: 0.15 + Math.random() * 0.25,
                size: 1 + Math.random() * 2,
                opacity: 0.05 + Math.random() * 0.15
            });
        }

        let lastScrollY = window.scrollY;

        const animateManifesto = () => {
            ctx.clearRect(0, 0, width, height);

            // Faint grid
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.006)';
            ctx.lineWidth = 1;
            const gridSize = 50;
            for (let x = 0; x < width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }

            // Draw moving telemetry data points
            dots.forEach(d => {
                // Move dot
                d.y += d.speedY;

                // Add scroll parallax shift
                const scrollDiff = window.scrollY - lastScrollY;
                d.y += scrollDiff * 0.15;

                if (d.y > height) {
                    d.y = 0;
                    d.x = Math.random() * width;
                } else if (d.y < 0) {
                    d.y = height;
                    d.x = Math.random() * width;
                }

                ctx.fillStyle = `rgba(0, 240, 255, ${d.opacity})`;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
                ctx.fill();
            });

            lastScrollY = window.scrollY;
            requestAnimationFrame(animateManifesto);
        };

        animateManifesto();
    };

    initManifestoCanvas();

    // ==========================================
    // 2C. DOR DO MERCADO DATA FLOW CANVAS
    // ==========================================
    const initDorCanvas = () => {
        const canvas = document.getElementById('dor-particles-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;

        const packets = [];
        const packetCount = 22;

        // Handle resizing
        window.addEventListener('resize', () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        });

        // Create packets
        for (let i = 0; i < packetCount; i++) {
            packets.push({
                x: Math.random() * width,
                y: Math.random() * height,
                speedX: 0.6 + Math.random() * 1.4,
                length: 20 + Math.random() * 40,
                opacity: 0.08 + Math.random() * 0.15
            });
        }

        const animateDor = () => {
            ctx.clearRect(0, 0, width, height);

            ctx.lineWidth = 1;
            packets.forEach(p => {
                p.x += p.speedX;
                if (p.x - p.length > width) {
                    p.x = -p.length;
                    p.y = Math.random() * height;
                }

                // Draw trailing data line
                const grad = ctx.createLinearGradient(p.x - p.length, p.y, p.x, p.y);
                grad.addColorStop(0, 'transparent');
                grad.addColorStop(1, `rgba(0, 240, 255, ${p.opacity})`);

                ctx.strokeStyle = grad;
                ctx.beginPath();
                ctx.moveTo(p.x - p.length, p.y);
                ctx.lineTo(p.x, p.y);
                ctx.stroke();

                // Tiny head pulse
                ctx.fillStyle = `rgba(0, 240, 255, ${p.opacity * 2})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(animateDor);
        };

        animateDor();
    };

    initDorCanvas();

    // ==========================================
    // 3. SCROLL-LINKED MANIFESTO LOGIC (In-place step scroll)
    // ==========================================
    const initManifestoScroll = () => {
        const manifestoSection = document.getElementById('manifesto');
        const phrases = document.querySelectorAll('.manifesto-sentence');

        if (!manifestoSection || phrases.length === 0) return;

        let rafScheduled = false;

        const handleScroll = () => {
            const rect = manifestoSection.getBoundingClientRect();
            const sectionHeight = rect.height;
            const viewHeight = window.innerHeight;

            const totalScrollableDistance = sectionHeight - viewHeight;
            if (totalScrollableDistance <= 0) {
                rafScheduled = false;
                return;
            }

            let progress = -rect.top / totalScrollableDistance;
            progress = Math.max(0, Math.min(1, progress));

            const numPhrases = phrases.length;
            const index = Math.min(Math.floor(progress * numPhrases), numPhrases - 1);

            phrases.forEach((phrase, idx) => {
                phrase.classList.remove('active', 'past', 'future');
                if (idx === index) {
                    phrase.classList.add('active');
                } else if (idx < index) {
                    phrase.classList.add('past');
                } else {
                    phrase.classList.add('future');
                }
            });

            rafScheduled = false;
        };

        window.addEventListener('scroll', () => {
            if (!rafScheduled) {
                rafScheduled = true;
                requestAnimationFrame(handleScroll);
            }
        }, { passive: true });

        handleScroll(); // Initial call
    };

    initManifestoScroll();

    // ==========================================
    // 4. GENERAL ELEMENT SCROLL REVEAL
    // ==========================================
    const revealElements = document.querySelectorAll('.dor-card, .timeline-item');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 5. INTERACTIVE DASHBOARD MAP (PROPOSTA)
    // ==========================================
    const dashCanvas = document.getElementById('dash-map-canvas');
    if (dashCanvas) {
        const ctx = dashCanvas.getContext('2d');
        let width = dashCanvas.width = dashCanvas.offsetWidth;
        let height = dashCanvas.height = dashCanvas.offsetHeight;

        window.addEventListener('resize', () => {
            width = dashCanvas.width = dashCanvas.offsetWidth;
            height = dashCanvas.height = dashCanvas.offsetHeight;
        });

        // Simulating streets grid
        const drawGridStreets = () => {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
            ctx.lineWidth = 2;

            // Draw horizontal and vertical streets
            for (let i = 40; i < width; i += 60) {
                ctx.beginPath();
                ctx.moveTo(i, 0);
                ctx.lineTo(i, height);
                ctx.stroke();
            }
            for (let j = 30; j < height; j += 60) {
                ctx.beginPath();
                ctx.moveTo(0, j);
                ctx.lineTo(width, j);
                ctx.stroke();
            }
        };

        // Vehicles data
        const vehiclePoints = [
            { x: 100, y: 90, tx: 220, ty: 90, color: 'var(--color-neon-cyan)', name: 'VEIC-01', tail: [] },
            { x: 280, y: 150, tx: 280, ty: 210, color: '#ef4444', name: 'VEIC-08', tail: [] },
            { x: 160, y: 210, tx: 40, ty: 210, color: 'var(--color-neon-cyan)', name: 'FROTA-A', tail: [] }
        ];

        const animateDashboardMap = () => {
            ctx.clearRect(0, 0, width, height);
            drawGridStreets();

            vehiclePoints.forEach(v => {
                // Direction vector
                const dx = v.tx - v.x;
                const dy = v.ty - v.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 2) {
                    // Choose next target location on streets grid intersections
                    const gridX = Math.floor(Math.random() * (width / 60)) * 60 + 40;
                    const gridY = Math.floor(Math.random() * (height / 60)) * 60 + 30;
                    v.tx = Math.max(20, Math.min(width - 20, gridX));
                    v.ty = Math.max(20, Math.min(height - 20, gridY));
                } else {
                    // Move vehicle point
                    v.x += (dx / dist) * 0.8;
                    v.y += (dy / dist) * 0.8;
                }

                // Store tail trail
                v.tail.push({ x: v.x, y: v.y });
                if (v.tail.length > 30) v.tail.shift();

                // Draw tail route line
                ctx.strokeStyle = v.color === '#ef4444' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(0, 240, 255, 0.15)';
                ctx.lineWidth = 3;
                ctx.beginPath();
                if (v.tail.length > 0) {
                    ctx.moveTo(v.tail[0].x, v.tail[0].y);
                    for (let i = 1; i < v.tail.length; i++) {
                        ctx.lineTo(v.tail[i].x, v.tail[i].y);
                    }
                }
                ctx.stroke();

                // Draw actual vehicle node
                ctx.fillStyle = v.color;
                ctx.beginPath();
                ctx.arc(v.x, v.y, 4, 0, Math.PI * 2);
                ctx.fill();

                // Draw vehicle text label
                ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
                ctx.font = '9px Outfit';
                ctx.fillText(v.name, v.x + 8, v.y - 4);
            });

            requestAnimationFrame(animateDashboardMap);
        };

        animateDashboardMap();

        // Randomly update dashboard speed telemetry values
        const valSpeedEl = document.getElementById('val-speed');
        if (valSpeedEl) {
            setInterval(() => {
                const currentSpeed = 74 + Math.floor(Math.random() * 20);
                valSpeedEl.innerHTML = `${currentSpeed}<span>km/h</span>`;
            }, 3000);
        }
    }

    // ==========================================
    // 5B. PROPOSTA CONNECTING SVG LINES
    // ==========================================
    const initConnectingLines = () => {
        const svg = document.getElementById('proposta-connecting-svg');
        const grid = document.querySelector('.proposta-grid');
        const cards = document.querySelectorAll('.proposta-bloco-card');
        const dash = document.getElementById('dashboard-visualiser');

        if (!svg || !grid || cards.length === 0 || !dash) return;

        svg.innerHTML = '';
        const paths = [];
        const pulses = [];

        cards.forEach((card, idx) => {
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.classList.add('connecting-path');
            svg.appendChild(path);
            paths.push(path);

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('r', '3.5');
            circle.classList.add('pulse-circle');
            svg.appendChild(circle);
            pulses.push(circle);
        });

        let pulseAnimations = Array(cards.length).fill(null);

        const updatePaths = () => {
            const gridRect = grid.getBoundingClientRect();
            const dashRect = dash.getBoundingClientRect();

            const dashHeader = dash.querySelector('.dashboard-header');
            const headerRect = dashHeader ? dashHeader.getBoundingClientRect() : null;

            const targetX = dashRect.left - gridRect.left;
            const targetY = headerRect
                ? (headerRect.top - gridRect.top + headerRect.height / 2)
                : (dashRect.top - gridRect.top + 25);

            cards.forEach((card, idx) => {
                const cardRect = card.getBoundingClientRect();
                const startX = cardRect.right - gridRect.left;
                const startY = cardRect.top - gridRect.top + (cardRect.height / 2);

                const cp1X = startX + (targetX - startX) * 0.45;
                const cp1Y = startY;
                const cp2X = startX + (targetX - startX) * 0.55;
                const cp2Y = targetY;

                const d = `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${targetX} ${targetY}`;
                paths[idx].setAttribute('d', d);

                if (card.classList.contains('active')) {
                    paths[idx].classList.add('active');
                } else {
                    paths[idx].classList.remove('active');
                }
            });
        };

        const triggerPulseAnimation = (idx) => {
            if (pulseAnimations[idx]) {
                cancelAnimationFrame(pulseAnimations[idx]);
            }

            const path = paths[idx];
            const circle = pulses[idx];
            const length = path.getTotalLength();

            circle.classList.add('active');

            let start = null;
            const duration = 1000;

            const step = (timestamp) => {
                if (!start) start = timestamp;
                const elapsed = timestamp - start;
                const progress = Math.min(elapsed / duration, 1);

                try {
                    const point = path.getPointAtLength(progress * length);
                    circle.setAttribute('cx', point.cx || point.x);
                    circle.setAttribute('cy', point.cy || point.y);
                } catch (e) {
                    // Fallback in case of SVG path length issues
                }

                if (progress < 1) {
                    pulseAnimations[idx] = requestAnimationFrame(step);
                } else {
                    circle.classList.remove('active');
                }
            };

            pulseAnimations[idx] = requestAnimationFrame(step);
        };

        window.addEventListener('resize', updatePaths);
        setTimeout(updatePaths, 150);

        window.triggerProposalLinePulse = (idx) => {
            updatePaths();
            paths.forEach((p, i) => {
                if (i === idx) {
                    p.classList.add('active');
                } else {
                    p.classList.remove('active');
                }
            });
            triggerPulseAnimation(idx);
        };

        setTimeout(() => {
            const activeIdx = Array.from(cards).findIndex(c => c.classList.contains('active'));
            if (activeIdx !== -1) {
                window.triggerProposalLinePulse(activeIdx);
            }
        }, 600);
    };

    initConnectingLines();

    // Dashboard View Mode selection controller
    const blocoCards = document.querySelectorAll('.proposta-bloco-card');
    const panelNameEl = document.getElementById('dash-panel-name');
    const valEventsEl = document.getElementById('val-events');
    const alertsFeedEl = document.getElementById('dashboard-alerts-feed');

    blocoCards.forEach((card, idx) => {
        card.addEventListener('click', () => {
            blocoCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            if (window.triggerProposalLinePulse) {
                window.triggerProposalLinePulse(idx);
            }

            const blocId = card.getAttribute('data-bloc');

            // Custom mock dashboard values depending on active card
            if (blocId === '1') {
                panelNameEl.innerText = 'Painel: Monitoramento';
                valEventsEl.innerHTML = '3';
                alertsFeedEl.innerHTML = `
                    <div class="alert-item"><span>Alerta: Excesso Vel.</span><span>FROTA-A</span></div>
                    <div class="alert-item"><span>Ignição Ligada</span><span>VEIC-08</span></div>
                `;
            } else if (blocId === '2') {
                panelNameEl.innerText = 'Painel: Central Ocorrências';
                valEventsEl.innerHTML = '12';
                alertsFeedEl.innerHTML = `
                    <div class="alert-item" style="color: #f6ad55; background-color: rgba(246, 173, 85, 0.08); border-color: rgba(246, 173, 85, 0.2);"><span>Pânico Ativado</span><span>CAR-04</span></div>
                    <div class="alert-item"><span>Bloqueio Enviado</span><span>MOTO-12</span></div>
                `;
            } else if (blocId === '3') {
                panelNameEl.innerText = 'Painel: Telemetria CAN';
                valEventsEl.innerHTML = '92%<span>RPM</span>';
                alertsFeedEl.innerHTML = `
                    <div class="alert-item"><span>RPM Acima limite</span><span>TRUCK-02</span></div>
                    <div class="alert-item"><span>Temperatura OK</span><span>TRUCK-05</span></div>
                `;
            } else if (blocId === '4') {
                panelNameEl.innerText = 'Painel: App Status';
                valEventsEl.innerHTML = '218<span>online</span>';
                alertsFeedEl.innerHTML = `
                    <div class="alert-item"><span>Checklist Iniciado</span><span>MOT-CARLOS</span></div>
                    <div class="alert-item"><span>Jornada Aberta</span><span>MOT-JULIO</span></div>
                `;
            } else if (blocId === '5') {
                panelNameEl.innerText = 'Painel: Integrador API';
                valEventsEl.innerHTML = '200<span>status</span>';
                alertsFeedEl.innerHTML = `
                    <div class="alert-item"><span>ERP Sync OK</span><span>SAP-GATE</span></div>
                    <div class="alert-item"><span>Post Webhook</span><span>9.2k calls</span></div>
                `;
            } else if (blocId === '6') {
                panelNameEl.innerText = 'Painel: Evolução Custom';
                valEventsEl.innerHTML = 'Fila Active';
                alertsFeedEl.innerHTML = `
                    <div class="alert-item" style="color: var(--color-neon-cyan); background-color: rgba(0, 240, 255, 0.08); border-color: rgba(0, 240, 255, 0.2);"><span>Deploy Relatório</span><span>CodeScript</span></div>
                    <div class="alert-item"><span>Módulo Homologado</span><span>OK</span></div>
                `;
            }
        });
    });

    // ==========================================
    // 6. PRÓXIMA CAMADA (Wireframe interaction on scroll)
    // ==========================================
    const layerBlocks = document.querySelectorAll('.layer-block');
    const wireframeNodes = document.querySelectorAll('.wireframe-node');
    const telemetryBadges = document.querySelectorAll('.telemetry-badge');

    if (layerBlocks.length > 0) {
        const layerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    layerBlocks.forEach(b => b.classList.remove('active'));
                    entry.target.classList.add('active');

                    const layerNum = entry.target.getAttribute('data-layer');

                    // Show corresponding glow node on wireframe car
                    wireframeNodes.forEach(node => node.classList.remove('visible'));
                    const targetNode = document.getElementById(`node-${layerNum}`);
                    if (targetNode) targetNode.classList.add('visible');

                    // Show corresponding floating badge
                    telemetryBadges.forEach(badge => badge.classList.remove('visible'));
                    const targetBadge = document.getElementById(`badge-${layerNum}`);
                    if (targetBadge) targetBadge.classList.add('visible');
                }
            });
        }, {
            root: null,
            rootMargin: '-40% 0px -40% 0px',
            threshold: 0.1
        });

        layerBlocks.forEach(block => layerObserver.observe(block));
    }

    // ==========================================
    // 7. TIMELINE TRACER LINE ANIMATION
    // ==========================================
    const timeline = document.getElementById('impl-timeline');
    const timelineLineFill = document.getElementById('timeline-indicator-line');
    const timelineVehicle = document.getElementById('timeline-vehicle');

    if (timeline && timelineLineFill) {
        const handleTimelineScroll = () => {
            const rect = timeline.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            const timelineStart = rect.top;
            const timelineHeight = rect.height;

            const startScrollPoint = viewHeight * 0.6;
            const scrollDistance = startScrollPoint - timelineStart;

            let progress = Math.max(0, Math.min(1, scrollDistance / (timelineHeight * 0.9)));
            timelineLineFill.style.height = `${progress * 100}%`;

            if (timelineVehicle) {
                timelineVehicle.style.top = `${progress * 100}%`;
            }
        };

        window.addEventListener('scroll', handleTimelineScroll);
        handleTimelineScroll();
    }

    // ==========================================
    // 8. AUTORIDADE COUNT-UP STATS ANIMATION
    // ==========================================
    const statsContainer = document.getElementById('auth-stats-container');
    const statNums = document.querySelectorAll('.stat-num');
    const statWords = document.querySelectorAll('.stat-word-anim');
    let animated = false;

    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    // Count-up numbers
                    statNums.forEach(num => {
                        const target = parseInt(num.getAttribute('data-val'));
                        if (isNaN(target)) return;
                        const suffix = num.innerText.replace(/[0-9]/g, '');
                        let current = 0;
                        const increment = target / 50;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                num.innerText = target + suffix;
                                clearInterval(timer);
                            } else {
                                num.innerText = Math.floor(current) + suffix;
                            }
                        }, 20);
                    });

                    // Stagger reveal of words
                    statWords.forEach((word, index) => {
                        setTimeout(() => {
                            word.classList.add('visible');
                        }, index * 200);
                    });
                }
            });
        }, { threshold: 0.25 });

        statsObserver.observe(statsContainer);
    }

    // ==========================================
    // 9. PARA QUEM É - CHECKLIST & PROFILE AUTO-ROTATE
    // ==========================================
    const targetSection = document.getElementById('target');
    const targetItems = document.querySelectorAll('.target-item');
    const profileCards = document.querySelectorAll('.profile-card');

    if (targetSection) {
        // Scroll reveal target checklist
        const targetObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    targetItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, index * 150);
                    });
                }
            });
        }, { threshold: 0.15 });
        targetObserver.observe(targetSection);

        // Auto rotate profile cards
        let currentProfileIdx = 0;
        let profileRotationInterval;

        const setActiveProfile = (index) => {
            profileCards.forEach(c => c.classList.remove('active'));
            if (profileCards[index]) {
                profileCards[index].classList.add('active');
                currentProfileIdx = index;
            }
        };

        const startProfileRotation = () => {
            profileRotationInterval = setInterval(() => {
                const nextIdx = (currentProfileIdx + 1) % profileCards.length;
                setActiveProfile(nextIdx);
            }, 4000);
        };

        const stopProfileRotation = () => {
            if (profileRotationInterval) clearInterval(profileRotationInterval);
        };

        profileCards.forEach((card, idx) => {
            card.addEventListener('click', () => {
                stopProfileRotation();
                setActiveProfile(idx);
                startProfileRotation(); // Restart interval on user click
            });
        });

        startProfileRotation();
    }
});
