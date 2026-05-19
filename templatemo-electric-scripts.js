// JavaScript Document

/*

TemplateMo 596 Electric Xtra

https://templatemo.com/tm-596-electric-xtra

*/

        // Entry cover
        const entryCover = document.getElementById('entryCover');
        const entryAccessButton = document.getElementById('entryAccessButton');

        if (entryCover) {
            window.scrollTo(0, 0);

            function enterSite() {
                if (entryCover.classList.contains('hidden')) return;

                entryCover.classList.add('hidden');
                document.body.classList.remove('intro-active');

                setTimeout(() => {
                    entryCover.remove();
                }, 850);
            }

            if (entryAccessButton) {
                entryAccessButton.addEventListener('click', (event) => {
                    event.stopPropagation();
                    enterSite();
                });
            }
        }

// Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 30;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 15 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
                
                // Randomly assign orange or blue color
                if (Math.random() > 0.5) {
                    particle.style.setProperty('--particle-color', '#00B2FF');
                    const before = particle.style.getPropertyValue('--particle-color');
                    particle.style.background = '#00B2FF';
                }
                
                particlesContainer.appendChild(particle);
            }
        }

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        // Active navigation highlighting
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-link');

        function updateActiveNav() {
            const scrollPosition = window.pageYOffset + 100;

            sections.forEach((section, index) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navItems.forEach(item => item.classList.remove('active'));
                    const currentNav = document.querySelector(`.nav-link[href="#${section.id}"]`);
                    if (currentNav) currentNav.classList.add('active');
                }
            });
        }

        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            updateActiveNav();
        });

        // Initial active nav update
        updateActiveNav();

        function smoothScrollTo(targetPosition, duration = 850) {
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            let startTime = null;

            function easeInOutCubic(t) {
                return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            }

            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));

                if (progress < 1) {
                    requestAnimationFrame(animation);
                }
            }

            requestAnimationFrame(animation);
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    const navbar = document.getElementById('navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    smoothScrollTo(targetPosition);
                }
            });
        });

        // Feature tabs functionality
        const tabs = document.querySelectorAll('.tab-item');
        const panels = document.querySelectorAll('.content-panel');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                
                // Remove active class from all tabs and panels
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                
                // Add active class to clicked tab and corresponding panel
                tab.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });

        // Form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            const whatsappNumber = '5538999951478';
            const whatsappMessage = [
                'Olá, vim pelo site WEB PULSE.',
                `Nome: ${name}`,
                `Email: ${email}`,
                `Assunto: ${subject}`,
                `Mensagem: ${message}`
            ].join('\n');

            window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener');
            this.reset();
        });

        // Portfolio mockup modal
        const portfolioModal = document.getElementById('portfolioModal');
        const portfolioModalImage = document.getElementById('portfolioModalImage');
        const portfolioModalTitle = document.getElementById('portfolioModalTitle');
        const portfolioModalClose = document.getElementById('portfolioModalClose');

        document.querySelectorAll('.portfolio-mockup img').forEach(image => {
            const markMissingMockup = () => {
                image.closest('.portfolio-mockup')?.classList.add('mockup-missing');
                image.remove();
            };

            image.addEventListener('error', markMissingMockup, { once: true });

            if (image.complete && image.naturalWidth === 0) {
                markMissingMockup();
            }
        });

        document.querySelectorAll('.portfolio-mockup').forEach(mockup => {
            mockup.addEventListener('click', () => {
                if (!portfolioModal || !portfolioModalImage || !portfolioModalTitle) return;

                const imagePath = mockup.getAttribute('data-full');
                const title = mockup.getAttribute('data-title') || mockup.textContent.trim();

                portfolioModalImage.src = imagePath;
                portfolioModalImage.alt = title;
                portfolioModalTitle.textContent = title;
                portfolioModal.classList.add('active');
                portfolioModal.setAttribute('aria-hidden', 'false');
            });
        });

        function closePortfolioModal() {
            if (!portfolioModal || !portfolioModalImage) return;

            portfolioModal.classList.remove('active');
            portfolioModal.setAttribute('aria-hidden', 'true');
            portfolioModalImage.src = '';
        }

        if (portfolioModalClose) {
            portfolioModalClose.addEventListener('click', closePortfolioModal);
        }

        if (portfolioModal) {
            portfolioModal.addEventListener('click', event => {
                if (event.target === portfolioModal) {
                    closePortfolioModal();
                }
            });
        }

        // Chat agent menu
        const chatAgentButton = document.getElementById('chatAgentButton');
        const chatAgentMenu = document.getElementById('chatAgentMenu');

        function closeChatAgentMenu() {
            if (!chatAgentButton || !chatAgentMenu) return;

            chatAgentMenu.classList.remove('active');
            chatAgentMenu.setAttribute('aria-hidden', 'true');
            chatAgentButton.setAttribute('aria-expanded', 'false');
        }

        if (chatAgentButton && chatAgentMenu) {
            chatAgentButton.addEventListener('click', event => {
                event.stopPropagation();
                const isOpen = chatAgentMenu.classList.toggle('active');

                chatAgentMenu.setAttribute('aria-hidden', String(!isOpen));
                chatAgentButton.setAttribute('aria-expanded', String(isOpen));
            });

            chatAgentMenu.addEventListener('click', event => {
                event.stopPropagation();
            });

            document.addEventListener('click', closeChatAgentMenu);
        }

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closePortfolioModal();
                closeChatAgentMenu();
            }
        });

        // Initialize particles
        createParticles();

        // Text rotation with character animation
        const textSets = document.querySelectorAll('.text-set');
        let currentIndex = 0;
        let isAnimating = false;

        function wrapTextInSpans(element) {
            const text = element.textContent;
            let charIndex = 0;

            element.innerHTML = text.split(/(\s+)/).map(part => {
                if (/^\s+$/.test(part)) return ' ';

                const chars = part.split('').map(char => {
                    const span = `<span class="char" style="animation-delay: ${charIndex * 0.05}s">${char}</span>`;
                    charIndex++;
                    return span;
                }).join('');

                return `<span class="word">${chars}</span>`;
            }).join('');
        }

        function animateTextIn(textSet) {
            const glitchText = textSet.querySelector('.glitch-text');
            const subtitle = textSet.querySelector('.subtitle');
            
            // Wrap text in spans for animation
            wrapTextInSpans(glitchText);
            
            // Update data attribute for glitch effect
            glitchText.setAttribute('data-text', glitchText.textContent);
            
            // Show subtitle after main text
            setTimeout(() => {
                subtitle.classList.add('visible');
            }, 800);
        }

        function animateTextOut(textSet) {
            const chars = textSet.querySelectorAll('.char');
            const subtitle = textSet.querySelector('.subtitle');
            
            // Animate characters out
            chars.forEach((char, i) => {
                char.style.animationDelay = `${i * 0.02}s`;
                char.classList.add('out');
            });
            
            // Hide subtitle
            subtitle.classList.remove('visible');
        }

        function rotateText() {
            if (isAnimating) return;
            isAnimating = true;

            const currentSet = textSets[currentIndex];
            const nextIndex = (currentIndex + 1) % textSets.length;
            const nextSet = textSets[nextIndex];

            // Animate out current text
            animateTextOut(currentSet);

            // After out animation, switch sets
            setTimeout(() => {
                currentSet.classList.remove('active');
                nextSet.classList.add('active');
                animateTextIn(nextSet);
                
                currentIndex = nextIndex;
                isAnimating = false;
            }, 600);
        }

        // Initialize first text set
        textSets[0].classList.add('active');
        animateTextIn(textSets[0]);

        // Start rotation after initial display
        setTimeout(() => {
            setInterval(rotateText, 5000); // Change every 5 seconds
        }, 4000);

        // Add random glitch effect
        setInterval(() => {
            const glitchTexts = document.querySelectorAll('.glitch-text');
            glitchTexts.forEach(text => {
                if (Math.random() > 0.95) {
                    text.style.animation = 'none';
                    setTimeout(() => {
                        text.style.animation = '';
                    }, 200);
                }
            });
        }, 3000);
