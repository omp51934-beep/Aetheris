// Aetheris — Interactive Micro-interactions & Motion Engine

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Console Log Simulation
    const consoleLog = document.querySelector('.interactive-terminal');
    if (consoleLog) {
        const lines = [
            '>> establishing quantum secure tunnel...',
            '>> cognitive response rate calibration: 0.08ms',
            '>> sync status: 99.98% optimized.',
            '>> monitoring spatial orientation matrix...',
            '>> Aetheris Node Core running successfully.'
        ];
        
        let index = 0;
        setInterval(() => {
            if (index < lines.length) {
                const newLine = document.createElement('div');
                newLine.className = 'terminal-line';
                newLine.innerHTML = `<span class="t-accent">[Sync]</span> ${lines[index]}`;
                consoleLog.appendChild(newLine);
                
                if (consoleLog.children.length > 5) {
                    consoleLog.removeChild(consoleLog.firstChild);
                }
                index++;
            } else {
                index = 0;
            }
        }, 3000);
    }

    // 2. Mouse Glow Effect for Bento Cards
    const cards = document.querySelectorAll('.bento-box');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 3. Pricing Toggle Interaction
    const pricingToggle = document.getElementById('pricing-toggle');
    const labelMonthly = document.getElementById('label-monthly');
    const labelYearly = document.getElementById('label-yearly');
    const priceAmountPro = document.getElementById('price-pro');
    const priceAmountDev = document.getElementById('price-dev');

    if (pricingToggle) {
        pricingToggle.addEventListener('click', () => {
            const isYearly = pricingToggle.classList.toggle('yearly');
            
            labelMonthly.classList.toggle('active', !isYearly);
            labelYearly.classList.toggle('active', isYearly);

            [priceAmountDev, priceAmountPro].forEach(priceEl => {
                if (priceEl) {
                    const monthlyVal = priceEl.getAttribute('data-monthly');
                    const yearlyVal = priceEl.getAttribute('data-yearly');
                    
                    priceEl.style.opacity = '0';
                    priceEl.style.transform = 'translateY(-5px)';
                    priceEl.style.transition = 'all 0.15s ease';
                    
                    setTimeout(() => {
                        priceEl.textContent = isYearly ? yearlyVal : monthlyVal;
                        priceEl.style.opacity = '1';
                        priceEl.style.transform = 'translateY(0)';
                    }, 150);
                }
            });
        });
    }

    // 4. Scroll-Triggered Reveal Engine
    const revealElements = document.querySelectorAll('.bento-box, .pricing-card-v2, .section-heading-wrapper');
    
    revealElements.forEach(el => {
        el.classList.add('scroll-hidden');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 5. Interactive 3D Card Tilt for Headset Image (Throttled for Performance)
    const deviceShowcase = document.querySelector('.hero-device-showcase');
    const deviceImage = document.querySelector('.device-image');
    let ticking = false;
    
    if (deviceShowcase && deviceImage) {
        deviceShowcase.addEventListener('mousemove', (e) => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const rect = deviceShowcase.getBoundingClientRect();
                    const width = rect.width;
                    const height = rect.height;
                    
                    const mouseX = (e.clientX - rect.left) / width - 0.5;
                    const mouseY = (e.clientY - rect.top) / height - 0.5;
                    
                    const maxTilt = 10;
                    const rotateX = -mouseY * maxTilt;
                    const rotateY = mouseX * maxTilt;
                    
                    deviceImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                    deviceImage.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        deviceShowcase.addEventListener('mouseleave', () => {
            deviceImage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            deviceImage.style.transition = 'transform 0.5s ease';
        });
    }

    // 5.1 Dynamic Parallax Background Grid
    const bgGrid = document.querySelector('.interactive-grid');
    window.addEventListener('mousemove', (e) => {
        const xOffset = (e.clientX / window.innerWidth - 0.5) * -20;
        const yOffset = (e.clientY / window.innerHeight - 0.5) * -20;
        if (bgGrid) {
            bgGrid.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
        }
    });

    // 5.2 Dynamic 3D Tilt for Bento Cards
    const bentoBoxes = document.querySelectorAll('.bento-box');
    bentoBoxes.forEach(box => {
        box.addEventListener('mousemove', (e) => {
            const rect = box.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;
            
            const mouseX = (e.clientX - rect.left) / width - 0.5;
            const mouseY = (e.clientY - rect.top) / height - 0.5;
            
            const maxTilt = 8; 
            const rotateX = -mouseY * maxTilt;
            const rotateY = mouseX * maxTilt;
            
            box.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
            box.style.boxShadow = `0 30px 60px rgba(0, 0, 0, 0.6), 0 0 35px rgba(129, 140, 248, 0.08)`;
            box.style.transition = 'transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
        });
        
        box.addEventListener('mouseleave', () => {
            box.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
            box.style.boxShadow = '';
            box.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease';
        });
    });

    // 6. Interactive Canvas Particle Engine (Optimized Loop & Render)
    const canvas = document.getElementById('neuro-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = 800; // Constrained height bounds

        let resizeTimeout;
        window.addEventListener('resize', () => {
            // Debounce canvas resizing to prevent scroll lag
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                width = canvas.width = window.innerWidth;
            }, 150);
        });

        const particles = [];
        const maxParticles = 30; // Further optimized count for lag-free rendering
        const maxDistance = 100;
        let mouse = { x: null, y: null };

        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor(x, y, isExplosion = false) {
                this.x = x || Math.random() * width;
                this.y = y || Math.random() * height;
                
                if (isExplosion) {
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 1.5 + 0.5;
                    this.vx = Math.cos(angle) * speed;
                    this.vy = Math.sin(angle) * speed;
                    this.radius = Math.random() * 1.5 + 0.5;
                    this.life = 80;
                } else {
                    this.vx = (Math.random() - 0.5) * 0.25;
                    this.vy = (Math.random() - 0.5) * 0.25;
                    this.radius = Math.random() * 1.2 + 0.8;
                    this.life = Infinity;
                }
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.life !== Infinity) {
                    this.life--;
                } else {
                    if (this.x < 0 || this.x > width) this.vx *= -1;
                    if (this.y < 0 || this.y > height) this.vy *= -1;
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                if (this.life !== Infinity) {
                    ctx.fillStyle = `rgba(56, 189, 248, ${this.life / 80})`;
                } else {
                    ctx.fillStyle = 'rgba(129, 140, 248, 0.3)';
                }
                ctx.fill();
            }
        }

        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }

        window.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;
            
            if (clickY < 800) {
                for (let i = 0; i < 8; i++) {
                    particles.push(new Particle(clickX, clickY, true));
                }
            }
        });

        function animate() {
            ctx.clearRect(0, 0, width, height);

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.update();
                p.draw();
                if (p.life <= 0) {
                    particles.splice(i, 1);
                }
            }

            // Connection checks
            for (let i = 0; i < particles.length; i++) {
                if (particles[i].life !== Infinity) continue;

                for (let j = i + 1; j < particles.length; j++) {
                    if (particles[j].life !== Infinity) continue;

                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < maxDistance) {
                        const alpha = (1 - dist / maxDistance) * 0.1;
                        ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
                        ctx.lineWidth = 0.6;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = particles[i].x - mouse.x;
                    const dy = particles[i].y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        const alpha = (1 - dist / 120) * 0.2;
                        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        animate();
    }

    // 7. Translucent Handshake Modal System
    const modal = document.getElementById('console-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const disconnectBtn = document.getElementById('disconnect-node-btn');
    const statusText = document.getElementById('modal-status-text');
    const descText = document.getElementById('modal-desc-text');
    const loader = document.getElementById('loader-sync');
    const checkmark = document.getElementById('success-checkmark');
    const modalTerminal = document.getElementById('modal-terminal-lines');
    const triggers = document.querySelectorAll('[href="#connect"]');
    const leadForm = document.getElementById('lead-capture-form');

    function logModalLine(text) {
        const line = document.createElement('div');
        line.textContent = `> ${text}`;
        modalTerminal.appendChild(line);
        modalTerminal.scrollTop = modalTerminal.scrollHeight;
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            
            modal.classList.add('active');
            statusText.textContent = "Establishing Synapse...";
            descText.textContent = "Attempting secure cognitive connection with orbital mesh coordinate node-cluster-04.";
            loader.style.display = "block";
            checkmark.style.display = "none";
            disconnectBtn.style.display = "none";
            leadForm.style.display = "none";
            modalTerminal.style.display = "flex";
            modalTerminal.innerHTML = "<div>> initiating handshake...</div>";

            setTimeout(() => {
                logModalLine("handshake acknowledged by server gateway.");
            }, 800);

            setTimeout(() => {
                logModalLine("calibrating neural response buffers...");
            }, 1600);

            setTimeout(() => {
                logModalLine("establishing secure cognitive tunnels [94.2 GHz]...");
            }, 2400);

            setTimeout(() => {
                loader.style.display = "none";
                checkmark.style.display = "block";
                statusText.textContent = "Synapse Handshake Complete";
                descText.textContent = "Connection complete. Please provide secure project credentials below to link your spatial gateway.";
                modalTerminal.style.display = "none"; // Hide terminal logs
                leadForm.style.display = "flex"; // Show lead capture form
            }, 3200);
        });
    });

    // Form submit simulator
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show dynamic success messages
            leadForm.style.display = "none";
            statusText.textContent = "Secure Node Synced";
            descText.textContent = "Handshake data packet sent. Our node architect will contact you via secure data stream shortly.";
            disconnectBtn.style.display = "inline-block";
        });
    }

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    if (disconnectBtn) {
        disconnectBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // 8. Translucent Custom Cursor Tracker Accent (60fps animation)
    const cursorDot = document.getElementById('custom-cursor');
    const cursorGlow = document.getElementById('custom-cursor-glow');

    if (cursorDot && cursorGlow) {
        window.addEventListener('mousemove', (e) => {
            // Instant center dot mapping
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            
            // Outer glow follows with transition for smooth delay feeling
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });

        // Trigger expanding animation on hoverable tags
        const hoverables = document.querySelectorAll('a, button, .side-link, .faq-question, input, textarea');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hovering');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hovering');
            });
        });
    }

    // 9. FAQ Accordion Trigger
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQ items for a clean accordion flow
                faqItems.forEach(i => i.classList.remove('active'));

                // Toggle active on clicked item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // 10. Dynamic Tab Visibility Title Toggles
    const originalTitle = document.title;
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.title = 'Aetheris // Sync Offline';
        } else {
            document.title = originalTitle;
        }
    });

    // 11. Translucent Node Consent Banner Slide-In
    const consentBanner = document.getElementById('consent-banner');
    const consentAckBtn = document.getElementById('consent-ack-btn');

    if (consentBanner && consentAckBtn) {
        if (!localStorage.getItem('aetheris_consent_acknowledged')) {
            setTimeout(() => {
                consentBanner.classList.add('active');
            }, 3000);
        }

        consentAckBtn.addEventListener('click', () => {
            consentBanner.classList.remove('active');
            localStorage.setItem('aetheris_consent_acknowledged', 'true');
        });
    }
});
