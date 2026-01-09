document.addEventListener('DOMContentLoaded', function() {
    // --- Element Selections ---
    const splashScreen = document.getElementById('splash-screen');
    const openButton = document.getElementById('open-invitation');
    const curtainLeft = document.getElementById('curtain-left');
    const curtainRight = document.getElementById('curtain-right');
    const mainContent = document.getElementById('main-content');
    const music = document.getElementById('background-music');
    const musicControlButton = document.getElementById('music-control-button');
    const guestbookForm = document.getElementById('guestbook-form');
    const messagesContainer = document.getElementById('guestbook-messages');
    const copyButton = document.getElementById('copy-button');
    const accountNumber = document.getElementById('account-number').innerText;
    
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('#main-nav a');
    const sections = document.querySelectorAll('section[id], header[id]');
    const homeSection = document.getElementById('home');

    // --- Curtain Animation Logic ---
    openButton.addEventListener('click', function() {
        splashScreen.classList.add('content-hidden');
        setTimeout(() => {
            curtainLeft.classList.add('open');
            curtainRight.classList.add('open');
        }, 500); 
        setTimeout(() => {
            mainContent.classList.add('visible');
            splashScreen.classList.add('hidden');
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
            music.play().then(() => {
                musicControlButton.classList.remove('play');
                musicControlButton.classList.add('pause');
            }).catch(error => {
                console.log("Autoplay was prevented.");
            });
        }, 1800);
    });

    // --- REFINED Navigation Visibility Logic ---
    // This logic shows the nav only after the user has scrolled past the hero section.
    const heroHeight = homeSection.offsetHeight;
    
    const handleNavVisibilityOnScroll = () => {
        // We check if the scroll position is greater than or equal to the hero section's height.
        // A small buffer (e.g., 50px) can be subtracted if needed, but starting with the exact height is more precise.
        if (window.scrollY >= heroHeight) {
            mainNav.classList.add('nav-visible');
        } else {
            mainNav.classList.remove('nav-visible');
        }
    };

    window.addEventListener('scroll', handleNavVisibilityOnScroll);

    // --- Music Player Control ---
    musicControlButton.addEventListener('click', function() {
        if (music.paused) {
            music.play();
            musicControlButton.classList.remove('play');
            musicControlButton.classList.add('pause');
        } else {
            music.pause();
            musicControlButton.classList.remove('pause');
            musicControlButton.classList.add('play');
        }
    });

    // --- Navigation Highlighting on Scroll ---
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px' });

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // --- Fade-in Animation on Scroll ---
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(section => {
        fadeObserver.observe(section);
    });

    // --- Guestbook Form ---
    if (guestbookForm) {
        guestbookForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const guestName = document.getElementById('guest-name').value;
            const guestMessage = document.getElementById('guest-message').value;

            const messageItem = document.createElement('div');
            messageItem.classList.add('message-item');
            messageItem.innerHTML = `<p class="name">${guestName}</p><p class="text">${guestMessage}</p>`;
            
            messagesContainer.prepend(messageItem);
            guestbookForm.reset();
        });
    }

    // --- Copy to Clipboard ---
    if (copyButton) {
        copyButton.addEventListener('click', function() {
            navigator.clipboard.writeText(accountNumber).then(() => {
                copyButton.textContent = 'Berhasil Disalin!';
                setTimeout(() => {
                    copyButton.textContent = 'Salin Nomor Rekening';
                }, 2000);
            }).catch(err => {
                console.error('Gagal menyalin teks: ', err);
            });
        });
    }
});
