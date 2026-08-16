    document.addEventListener('DOMContentLoaded', () => {
        // ==========================================
        // Semantic Tab System (WAI-ARIA)
        // ==========================================
        const tabs = document.querySelectorAll('[role="tab"]');
        const panels = document.querySelectorAll('[role="tabpanel"]');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => switchTab(tab));
            tab.addEventListener('keydown', (e) => {
                let targetTab = null;
                if (e.key === 'ArrowRight') {
                    targetTab = tab.nextElementSibling || tabs[0];
                } else if (e.key === 'ArrowLeft') {
                    targetTab = tab.previousElementSibling || tabs[tabs.length - 1];
                }

                if (targetTab) {
                    targetTab.focus();
                    switchTab(targetTab);
                }
            });
        });

        function switchTab(newTab) {
            const targetPanelId = newTab.getAttribute('aria-controls');

            tabs.forEach(t => {
                t.setAttribute('aria-selected', 'false');
                t.setAttribute('tabindex', '-1');
            });

            panels.forEach(p => {
                p.setAttribute('hidden', 'true');
            });

            newTab.setAttribute('aria-selected', 'true');
            newTab.setAttribute('tabindex', '0');
            
            const activePanel = document.getElementById(targetPanelId);
            if (activePanel) {
                activePanel.removeAttribute('hidden');
            }
        }

        // ==========================================
        // Mobile Navigation Toggle
        // ==========================================
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('primary-navigation');

        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            closeBooksMenu(false);
        });

        // ==========================================
        // Books Dropdown (global nav — WAI-ARIA menu button pattern)
        // Present on every page. Enter/Space/ArrowDown on the trigger opens
        // the menu and focuses the first item (ArrowUp focuses the last);
        // inside the menu, Up/Down move between items (wrapping), Home/End
        // jump to the ends, Escape closes and returns focus to the trigger,
        // and Tab lets focus continue naturally while closing the menu so it
        // doesn't stay open over whatever's focused next.
        // ==========================================
        const booksMenuButton = document.getElementById('booksMenuButton');
        const booksMenu = document.getElementById('books-menu');
        const booksMenuItems = booksMenu ? Array.from(booksMenu.querySelectorAll('[role="menuitem"]')) : [];

        function openBooksMenu(focusIndex) {
            booksMenuButton.setAttribute('aria-expanded', 'true');
            booksMenu.hidden = false;
            if (typeof focusIndex === 'number') {
                booksMenuItems[focusIndex].focus();
            }
        }

        function closeBooksMenu(returnFocus) {
            if (!booksMenuButton || booksMenuButton.getAttribute('aria-expanded') !== 'true') return;
            booksMenuButton.setAttribute('aria-expanded', 'false');
            booksMenu.hidden = true;
            if (returnFocus) booksMenuButton.focus();
        }

        if (booksMenuButton && booksMenu) {
            booksMenuButton.addEventListener('click', () => {
                const isOpen = booksMenuButton.getAttribute('aria-expanded') === 'true';
                isOpen ? closeBooksMenu(false) : openBooksMenu();
            });

            booksMenuButton.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                    e.preventDefault();
                    openBooksMenu(0);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    openBooksMenu(booksMenuItems.length - 1);
                } else if (e.key === 'Escape') {
                    closeBooksMenu(false);
                }
            });

            booksMenu.addEventListener('keydown', (e) => {
                const currentIndex = booksMenuItems.indexOf(document.activeElement);

                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    booksMenuItems[(currentIndex + 1) % booksMenuItems.length].focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    booksMenuItems[(currentIndex - 1 + booksMenuItems.length) % booksMenuItems.length].focus();
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    booksMenuItems[0].focus();
                } else if (e.key === 'End') {
                    e.preventDefault();
                    booksMenuItems[booksMenuItems.length - 1].focus();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    closeBooksMenu(true);
                } else if (e.key === 'Tab') {
                    closeBooksMenu(false);
                }
            });

            document.addEventListener('click', (e) => {
                if (!booksMenuButton.contains(e.target) && !booksMenu.contains(e.target)) {
                    closeBooksMenu(false);
                }
            });
        }

        // ==========================================
        // Accessibility Toggles (Contrast & Text)
        // ==========================================
        const contrastToggle = document.getElementById('contrastToggle');
        const textSizeToggle = document.getElementById('textSizeToggle');

        contrastToggle.addEventListener('click', () => {
            const isHighContrast = document.documentElement.getAttribute('data-theme') === 'high-contrast';
            if (isHighContrast) {
                document.documentElement.removeAttribute('data-theme');
                contrastToggle.setAttribute('aria-pressed', 'false');
            } else {
                document.documentElement.setAttribute('data-theme', 'high-contrast');
                contrastToggle.setAttribute('aria-pressed', 'true');
            }
        });

        textSizeToggle.addEventListener('click', () => {
            // Nearly every type size in main.css is set in rem, which is relative
            // to the root (<html>) element's font-size, not body's — so this has
            // to scale documentElement, not body, or the rem-based text (i.e.
            // almost all of it) never actually changes size.
            const isLarge = document.documentElement.style.fontSize === '120%';
            if (isLarge) {
                document.documentElement.style.fontSize = '100%';
                textSizeToggle.setAttribute('aria-pressed', 'false');
            } else {
                document.documentElement.style.fontSize = '120%';
                textSizeToggle.setAttribute('aria-pressed', 'true');
            }
        });

        // Header Scroll Elevation
        const header = document.querySelector('.header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // ==========================================
        // Back to Top
        // (site-wide — the button is injected here, not hand-copied into
        // every page's HTML, so it shows up consistently everywhere main.js
        // is loaded without needing to be added page by page)
        // ==========================================
        const backToTopBtn = document.createElement('button');
        backToTopBtn.type = 'button';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.setAttribute('aria-label', 'Back to top');
        backToTopBtn.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
        document.body.appendChild(backToTopBtn);

        function updateBackToTopVisibility() {
            backToTopBtn.classList.toggle('is-visible', window.scrollY > window.innerHeight);
        }

        window.addEventListener('scroll', updateBackToTopVisibility);
        updateBackToTopVisibility();

        backToTopBtn.addEventListener('click', () => {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });

        // Buttons already activate on Enter/Space natively; this handler
        // makes that explicit rather than relying on implicit UA behavior.
        backToTopBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                backToTopBtn.click();
            }
        });

        // ==========================================
        // Notify Me Signup (Formspree)
        // (only present on the hub page)
        // ==========================================
        const notifyForm = document.getElementById('notifyForm');
        if (notifyForm) {
            const notifyContent = document.getElementById('notifyContent');
            const notifyError = document.getElementById('notifyError');
            const notifySubmitBtn = notifyForm.querySelector('button[type="submit"]');

            notifyForm.addEventListener('submit', (e) => {
                e.preventDefault();
                notifyError.textContent = '';
                notifyError.classList.add('sr-only');

                notifySubmitBtn.disabled = true;
                notifySubmitBtn.textContent = 'Sending...';

                fetch(notifyForm.action, {
                    method: notifyForm.method,
                    body: new FormData(notifyForm),
                    headers: { 'Accept': 'application/json' }
                })
                .then((response) => {
                    if (response.ok) {
                        notifyContent.innerHTML = `
                            <h2>You're on the list!</h2>
                            <p>We'll email you the moment a new Discoveries book is ready.</p>
                        `;
                    } else {
                        return response.json().then((data) => {
                            const message = data && data.errors
                                ? data.errors.map((err) => err.message).join(', ')
                                : 'Something went wrong. Please try again.';
                            throw new Error(message);
                        });
                    }
                })
                .catch((err) => {
                    notifyError.textContent = err.message || 'Something went wrong. Please try again.';
                    notifyError.classList.remove('sr-only');
                    notifySubmitBtn.disabled = false;
                    notifySubmitBtn.textContent = 'Notify Me';
                });
            });
        }

        // ==========================================
        // FAQ Accordion
        // (only present on the hub page; one item open at a time)
        // ==========================================
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach((question) => {
            question.addEventListener('click', () => {
                const isOpen = question.getAttribute('aria-expanded') === 'true';

                faqQuestions.forEach((q) => {
                    q.setAttribute('aria-expanded', 'false');
                    document.getElementById(q.getAttribute('aria-controls')).hidden = true;
                });

                if (!isOpen) {
                    question.setAttribute('aria-expanded', 'true');
                    document.getElementById(question.getAttribute('aria-controls')).hidden = false;
                }
            });

            // Buttons already activate on Enter/Space natively; this handler
            // makes that explicit rather than relying on implicit UA behavior.
            question.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                    e.preventDefault();
                    question.click();
                }
            });
        });

        // ==========================================
        // Glossary Filter & Search
        // (only present on the glossary page; search and filter combine —
        // search runs within whichever book filter is currently active)
        // ==========================================
        const glossaryList = document.getElementById('glossaryList');
        if (glossaryList) {
            const filterPills = document.querySelectorAll('.filter-pill');
            const searchInput = document.getElementById('glossary-search-input');
            const entries = glossaryList.querySelectorAll('.glossary-entry');
            const noResults = document.getElementById('glossaryNoResults');
            let activeFilter = 'all';

            function applyGlossaryFilters() {
                const query = searchInput.value.trim().toLowerCase();
                let visibleCount = 0;

                entries.forEach((entry) => {
                    const books = entry.dataset.books.split(' ');
                    const matchesFilter = activeFilter === 'all' || books.includes(activeFilter);
                    const termText = entry.querySelector('.glossary-term').textContent.toLowerCase();
                    const matchesSearch = query === '' || termText.includes(query);
                    const visible = matchesFilter && matchesSearch;

                    entry.hidden = !visible;
                    if (visible) visibleCount++;
                });

                noResults.hidden = visibleCount > 0;
            }

            filterPills.forEach((pill) => {
                pill.addEventListener('click', () => {
                    activeFilter = pill.dataset.filter;
                    filterPills.forEach((p) => {
                        p.setAttribute('aria-pressed', p === pill ? 'true' : 'false');
                    });
                    applyGlossaryFilters();
                });

                // Buttons already activate on Enter/Space natively; this handler
                // makes that explicit rather than relying on implicit UA behavior.
                pill.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                        e.preventDefault();
                        pill.click();
                    }
                });
            });

            searchInput.addEventListener('input', applyGlossaryFilters);

            applyGlossaryFilters();
        }

        // ==========================================
        // Glossary Dynamic Back Link
        // (only present on the glossary page)
        // The glossary is linked from every page's nav, not just one book,
        // so a single hardcoded "back" destination is wrong for most
        // visitors. This sends people back to whichever page actually
        // linked here, using document.referrer, and falls back to the
        // default "Back to Vaxzinate" (hub) link already in the HTML when
        // there's no usable referrer. glossary/index.html is always exactly
        // one directory deep, so "../" + the referrer's path resolves
        // correctly regardless of how deep that page is.
        // To add a nicer label for a new book page, add one line below —
        // anything not listed still gets a working link, just a generic
        // label.
        // ==========================================
        const glossaryBackLink = document.getElementById('glossary-back-link');
        if (glossaryBackLink) {
            const knownPages = {
                '/index.html': 'Vaxzinate',
                '/books/vaccines/index.html': 'Vaccine Discoveries',
                '/books/vaccines/types/index.html': 'Vaccine Types',
                '/books/vaccines/how-it-works/index.html': 'How Vaccines Train Immunity',
                '/books/vaccines/clinical-evidence/index.html': 'Clinical Evidence & Safety',
                '/books/teeth/index.html': 'Healthy Teeth',
                '/books/sleep/index.html': 'Healthy Sleep',
                '/books/eating/index.html': 'Eating Well'
            };

            if (document.referrer) {
                try {
                    const referrerUrl = new URL(document.referrer);
                    if (referrerUrl.origin === window.location.origin) {
                        let path = referrerUrl.pathname;
                        if (path.endsWith('/')) path += 'index.html';

                        if (path !== window.location.pathname) {
                            const relativeHref = '../' + path.replace(/^\//, '');
                            const label = knownPages[path] || 'the Previous Page';
                            glossaryBackLink.setAttribute('href', relativeHref);
                            document.getElementById('glossary-back-label').textContent = label;
                        }
                    }
                } catch (e) {
                    // Malformed or unparseable referrer; keep the default hub link.
                }
            }
        }

        // ==========================================
        // Interactive Immunity Simulator Physics Engine
        // (only present on pages that include the simulator markup)
        // ==========================================
        const CANVAS = document.getElementById('simCanvas');
        if (!CANVAS) return;

        const CTX = CANVAS.getContext('2d');
        const POPULATION_SIZE = 120;
        const PARTICLE_RADIUS = 5;
        const COLLISION_DISTANCE = PARTICLE_RADIUS * 2;

        const COLORS = {
            susceptible: '#ADB5BD',
            vaccinated: '#4ADEDE',
            infected: '#D90429',
            recovered: '#0F8244'
        };

        const STATE = {
            SUSCEPTIBLE: 0,
            VACCINATED: 1,
            INFECTED: 2,
            RECOVERED: 3
        };

        let particles = [];
        let isPaused = false;
        let simStartTime = Date.now();
        let initialSusceptibleCount = 0;

        const vaxSlider = document.getElementById('vaxCoverage');
        const transSlider = document.getElementById('transmissionRate');
        const recoverySlider = document.getElementById('recoveryTime');
        const vaxDisplay = document.getElementById('vaxCoverageDisplay');
        const transDisplay = document.getElementById('transRateDisplay');
        const recoveryDisplay = document.getElementById('recoveryTimeDisplay');
        const btnRestart = document.getElementById('btnRestart');
        const btnTogglePause = document.getElementById('btnTogglePause');
        const barVacc = document.getElementById('barVaccinated');
        const barRec = document.getElementById('barRecovered');
        const barInf = document.getElementById('barInfected');
        const barSusc = document.getElementById('barSusceptible');
        const statusLed = document.getElementById('statusLed');
        const statusText = document.getElementById('statusText');
        const simDayCount = document.getElementById('simDayCount');
        const thresholdStatus = document.getElementById('thresholdStatus');
        const statExposed = document.getElementById('statExposed');
        const statAttackRate = document.getElementById('statAttackRate');

        class Node {
            constructor(x, y, state) {
                this.x = x;
                this.y = y;
                this.vx = (Math.random() - 0.5) * 2;
                this.vy = (Math.random() - 0.5) * 2;
                this.state = state;
                this.infectionTimer = 0;
            }

            update(transmissionProb, recoveryDuration, width, height) {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x - PARTICLE_RADIUS < 0) { this.x = PARTICLE_RADIUS; this.vx *= -1; }
                if (this.x + PARTICLE_RADIUS > width) { this.x = width - PARTICLE_RADIUS; this.vx *= -1; }
                if (this.y - PARTICLE_RADIUS < 0) { this.y = PARTICLE_RADIUS; this.vy *= -1; }
                if (this.y + PARTICLE_RADIUS > height) { this.y = height - PARTICLE_RADIUS; this.vy *= -1; }

                if (this.state === STATE.INFECTED) {
                    this.infectionTimer += 1 / 60;
                    if (this.infectionTimer >= recoveryDuration) {
                        this.state = STATE.RECOVERED;
                    }
                }
            }

            draw(ctx) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, PARTICLE_RADIUS, 0, Math.PI * 2);
                switch (this.state) {
                    case STATE.VACCINATED: ctx.fillStyle = COLORS.vaccinated; break;
                    case STATE.INFECTED: ctx.fillStyle = COLORS.infected; break;
                    case STATE.RECOVERED: ctx.fillStyle = COLORS.recovered; break;
                    default: ctx.fillStyle = COLORS.susceptible; break;
                }
                ctx.fill();

                if (this.state === STATE.INFECTED) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, PARTICLE_RADIUS + 4, 0, Math.PI * 2);
                    ctx.strokeStyle = 'rgba(217, 4, 41, 0.4)';
                    ctx.stroke();
                }
            }
        }

        function resolveCollisions(transmissionProb) {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const p1 = particles[i];
                    const p2 = particles[j];
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const dist = Math.hypot(dx, dy);

                    if (dist < COLLISION_DISTANCE) {
                        const normalX = dx / dist;
                        const normalY = dy / dist;
                        const kx = p1.vx - p2.vx;
                        const ky = p1.vy - p2.vy;
                        const p = 2 * (normalX * kx + normalY * ky) / 2;

                        p1.vx -= p * normalX;
                        p1.vy -= p * normalY;
                        p2.vx += p * normalX;
                        p2.vy += p * normalY;

                        if ((p1.state === STATE.INFECTED && p2.state === STATE.SUSCEPTIBLE) && Math.random() < transmissionProb) {
                            p2.state = STATE.INFECTED;
                        } else if ((p2.state === STATE.INFECTED && p1.state === STATE.SUSCEPTIBLE) && Math.random() < transmissionProb) {
                            p1.state = STATE.INFECTED;
                        }
                    }
                }
            }
        }

        function initSimulation() {
            particles = [];
            simStartTime = Date.now();
            const vaxRatio = parseInt(vaxSlider.value, 10) / 100;
            const vaxCount = Math.floor((POPULATION_SIZE - 2) * vaxRatio);
            const infectedCount = 2;
            const susceptibleCount = POPULATION_SIZE - vaxCount - infectedCount;

            initialSusceptibleCount = susceptibleCount;

            for (let i = 0; i < vaxCount; i++) {
                particles.push(new Node(Math.random() * CANVAS.width, Math.random() * CANVAS.height, STATE.VACCINATED));
            }
            for (let i = 0; i < susceptibleCount; i++) {
                particles.push(new Node(Math.random() * CANVAS.width, Math.random() * CANVAS.height, STATE.SUSCEPTIBLE));
            }
            for (let i = 0; i < infectedCount; i++) {
                particles.push(new Node(Math.random() * CANVAS.width, Math.random() * CANVAS.height, STATE.INFECTED));
            }

            updateThresholdUI();
        }

        function updateThresholdUI() {
            const vaxRate = parseInt(vaxSlider.value, 10);
            if (vaxRate >= 80) {
                thresholdStatus.className = 'threshold-badge threshold-safe';
                thresholdStatus.textContent = 'Protected';
            } else {
                thresholdStatus.className = 'threshold-badge threshold-danger';
                thresholdStatus.textContent = 'Vulnerable';
            }
        }

        function loop() {
            if (!isPaused) {
                CTX.clearRect(0, 0, CANVAS.width, CANVAS.height);

                const transProb = parseInt(transSlider.value, 10) / 100;
                const recoveryDuration = parseInt(recoverySlider.value, 10);

                let counts = { susc: 0, vacc: 0, inf: 0, rec: 0 };

                for (let p of particles) {
                    p.update(transProb, recoveryDuration, CANVAS.width, CANVAS.height);
                    p.draw(CTX);

                    if (p.state === STATE.SUSCEPTIBLE) counts.susc++;
                    if (p.state === STATE.VACCINATED) counts.vacc++;
                    if (p.state === STATE.INFECTED) counts.inf++;
                    if (p.state === STATE.RECOVERED) counts.rec++;
                }

                resolveCollisions(transProb);

                barVacc.style.width = (counts.vacc / POPULATION_SIZE * 100) + '%';
                barRec.style.width = (counts.rec / POPULATION_SIZE * 100) + '%';
                barInf.style.width = (counts.inf / POPULATION_SIZE * 100) + '%';
                barSusc.style.width = (counts.susc / POPULATION_SIZE * 100) + '%';

                const elapsedSecs = Math.floor((Date.now() - simStartTime) / 1000);
                simDayCount.textContent = elapsedSecs;

                const infectionsFromSusceptible = initialSusceptibleCount - counts.susc;
                const attackRate = initialSusceptibleCount > 0 
                    ? ((infectionsFromSusceptible / initialSusceptibleCount) * 100).toFixed(0) 
                    : 0;

                statExposed.textContent = `${infectionsFromSusceptible} / ${initialSusceptibleCount}`;
                statAttackRate.textContent = `${attackRate}%`;

                if (counts.inf === 0) {
                    statusLed.className = 'status-indicator status-contained';
                    statusText.textContent = 'Outbreak Contained';
                } else {
                    statusLed.className = 'status-indicator status-active';
                    statusText.textContent = 'Outbreak in Progress';
                }
            }

            requestAnimationFrame(loop);
        }

        vaxSlider.addEventListener('input', (e) => {
            vaxDisplay.textContent = e.target.value + '%';
            initSimulation();
        });

        transSlider.addEventListener('input', (e) => {
            transDisplay.textContent = `${e.target.value}%`;
        });

        recoverySlider.addEventListener('input', (e) => {
            recoveryDisplay.textContent = `${e.target.value}s`;
        });

        btnRestart.addEventListener('click', () => {
            initSimulation();
        });

        btnTogglePause.addEventListener('click', () => {
            isPaused = !isPaused;
            btnTogglePause.textContent = isPaused ? 'Resume' : 'Pause';
        });

        function resizeCanvas() {
            const rect = CANVAS.getBoundingClientRect();
            CANVAS.width = rect.width;
            CANVAS.height = 380;
            initSimulation();
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        loop();
    });
