document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll-Based Navigation (Scroll Spy & Smooth Scrolling)
    const contentViewport = document.getElementById('content-viewport');
    const sections = document.querySelectorAll('.portfolio-section');
    const tabButtons = document.querySelectorAll('.nav-tab');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            const targetSection = document.getElementById(`section-${targetTab}`);

            if (targetSection && contentViewport) {
                // Smooth scroll within the container
                contentViewport.scrollTo({
                    top: targetSection.offsetTop - 10,
                    behavior: 'smooth'
                });
            }
        });
    });

    if (contentViewport) {
        contentViewport.addEventListener('scroll', () => {
            let currentTab = 'dashboard';
            const scrollPosition = contentViewport.scrollTop + 140; // offset threshold

            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                
                if (scrollPosition >= top && scrollPosition < top + height) {
                    currentTab = section.getAttribute('id').replace('section-', '');
                }
            });

            tabButtons.forEach(btn => {
                if (btn.getAttribute('data-tab') === currentTab) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        });
    }

    // 2. Dual-Version Style Switcher Toggle
    const versionToggleBtn = document.getElementById('version-toggle-btn');
    const versionStatusText = document.getElementById('version-status-text');
    
    // Default theme is advanced workstation
    let currentTheme = localStorage.getItem('portfolio-theme') || 'workstation';
    
    function applyTheme(theme) {
        if (theme === 'minimalist') {
            document.body.classList.remove('theme-workstation');
            document.body.classList.add('theme-minimalist');
            if (versionStatusText) versionStatusText.textContent = "Version: Minimalist";
        } else {
            document.body.classList.remove('theme-minimalist');
            document.body.classList.add('theme-workstation');
            if (versionStatusText) versionStatusText.textContent = "Version: Workstation";
        }
        localStorage.setItem('portfolio-theme', theme);
    }
    
    // Apply initial theme
    applyTheme(currentTheme);
    
    if (versionToggleBtn) {
        versionToggleBtn.addEventListener('click', () => {
            currentTheme = document.body.classList.contains('theme-workstation') ? 'minimalist' : 'workstation';
            applyTheme(currentTheme);
        });
    }

    // 3. Auto-Typing Simulation in Terminal Card
    const typingOutput = document.querySelector('.typing-output');
    const linesToType = [
        "System: Online",
        "AWS SAA-C03 validation: OK",
        "SOCKS5 routing throughput: 85MB/s",
        "SIEM log analyzer active...",
        "Ready to build..."
    ];
    let currentLineIndex = 0;
    let currentCharIndex = 0;
    let typedText = "";

    function typeChar() {
        if (typingOutput && currentLineIndex < linesToType.length) {
            const currentLine = linesToType[currentLineIndex];
            
            if (currentCharIndex < currentLine.length) {
                typedText += currentLine[currentCharIndex];
                typingOutput.innerHTML = typedText + "<br>";
                currentCharIndex++;
                setTimeout(typeChar, 40); // speed of typing
            } else {
                typedText += "<span class='text-[#27c93f]'> ✔</span><br>";
                typingOutput.innerHTML = typedText;
                currentLineIndex++;
                currentCharIndex = 0;
                setTimeout(typeChar, 600); // delay before next line
            }
        }
    }
    // Start typing after a short delay
    setTimeout(typeChar, 1200);


    // 4. Cursor Glow Position Tracker (for Glass Cards glow effect)
    const glowCards = document.querySelectorAll('.glass-card, .certificate-badge-card, .hackathon-card, .skill-group');
    glowCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });


    // 5. Dynamic Shooting Stars Generator
    const starsContainer = document.getElementById('stars-container');
    function createShootingStar() {
        if (!starsContainer || document.body.classList.contains('theme-minimalist')) return;
        
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        // Randomize spawn position (top half of screen usually)
        const topVal = Math.random() * 60;
        const leftVal = 40 + Math.random() * 50;
        const delayVal = Math.random() * 3;
        const durationVal = 2 + Math.random() * 3;
        
        star.style.top = `${topVal}%`;
        star.style.left = `${leftVal}%`;
        star.style.animationDelay = `${delayVal}s`;
        star.style.animationDuration = `${durationVal}s`;
        
        starsContainer.appendChild(star);
        
        // Remove after animation completes to avoid memory leak
        setTimeout(() => {
            star.remove();
        }, (delayVal + durationVal) * 1000);
    }

    // Spawn shooting stars periodically
    setInterval(createShootingStar, 2500);
    for(let i = 0; i < 3; i++) {
        createShootingStar(); // spawn initial batch
    }


    // 6. Projects Category Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-mockup-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('active', 'bg-brand-blue', 'text-white');
                b.classList.add('bg-white/[0.02]', 'text-gray-400');
            });
            btn.classList.remove('bg-white/[0.02]', 'text-gray-400');
            btn.classList.add('active', 'bg-brand-blue', 'text-white');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    // 7. Reveal-on-Scroll Animations (Intersection Observer)
    let revealObserver;
    
    function triggerScrollReveal() {
        const elementsToReveal = document.querySelectorAll('.project-mockup-card, .certificate-badge-card, .hackathon-card, .skill-group, .stat-card, .about-text');
        elementsToReveal.forEach(el => {
            if (!el.classList.contains('show-element')) {
                el.classList.add('hidden-element');
            }
        });

        if (revealObserver) revealObserver.disconnect();

        revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show-element');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px -20px 0px'
        });

        elementsToReveal.forEach(el => {
            if (!el.classList.contains('show-element')) {
                revealObserver.observe(el);
            }
        });
    }
    
    // Initial run
    triggerScrollReveal();


    // 8. Fetch Page Views Counter
    const visitorCountEl = document.getElementById('visitor-count');
    if (visitorCountEl) {
        // Using a free, reliable hit counter API scoped to this portfolio namespace
        fetch('https://api.counterapi.dev/v1/sanjay-d-portfolio/hits/up')
            .then(res => res.json())
            .then(data => {
                if (data && data.value) {
                    visitorCountEl.textContent = data.value.toLocaleString();
                } else {
                    visitorCountEl.textContent = "1";
                }
            })
            .catch(err => {
                console.error("CounterAPI error:", err);
                visitorCountEl.textContent = "Active";
            });
    }

    // 9. Live Packet Counter Simulation
    const livePacketEl = document.getElementById('live-packet-counter');
    if (livePacketEl) {
        let count = 8520;
        setInterval(() => {
            if (document.body.classList.contains('theme-workstation')) {
                count += Math.floor(Math.random() * 4) + 1;
                livePacketEl.textContent = count.toLocaleString();
            }
        }, 1500);
    }
});
