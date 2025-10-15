document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Initialize AOS (Animate on Scroll) ---
    AOS.init({
        duration: 800,
        once: true,
    });

    // --- 2. Sticky Header on Scroll ---
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. Random Tagline Swapper ---
    const taglines = [
        "Your Subconscious. Upgraded.",
        "Don't Just Dream It. Book It.",
        "Sleep is the new Netflix.",
        "Inception-level experiences, without the confusing ending.",
        "Why count sheep when you can be one of the wolves of Wall Street?"
    ];
    const taglineElement = document.getElementById('tagline');

    if (taglineElement) {
        const setRandomTagline = () => {
            const currentTagline = taglineElement.textContent;
            let newTagline;
            do {
                newTagline = taglines[Math.floor(Math.random() * taglines.length)];
            } while (newTagline === currentTagline);
            
            taglineElement.style.opacity = 0;
            setTimeout(() => {
                taglineElement.textContent = newTagline;
                taglineElement.style.opacity = 1;
            }, 500); // Wait for fade out before changing content and fading in
        };
        
        // Initial call and set interval
        setRandomTagline();
        setInterval(setRandomTagline, 5000);
    }
    
    // --- 4. Featured Card Video on Hover (REMOVED - Not needed after image relocation) ---
    // The previous code block for video hover has been removed.

    // --- 5. Modal Functionality (Login/Signup) ---
    const modal = document.getElementById('auth-modal');
    const loginSignupBtn = document.getElementById('login-signup-btn');
    const closeBtn = document.querySelector('.modal-content .close-btn');
    const tabs = document.querySelectorAll('.modal-tabs .tab-link');
    const tabContents = document.querySelectorAll('.modal-content .tab-content');
    
    // Open/Close functions
    const openModal = () => { 
        if(modal) {
            modal.style.display = 'flex'; 
            document.body.style.overflow = 'hidden'; // 🔒 Freeze background scroll
        }
    };
    const closeModal = () => { 
        if(modal) {
            modal.style.display = 'none'; 
            document.body.style.overflow = 'auto'; // 🔓 Restore background scroll
        }
    };

    // Event Listeners for modal control
    if (loginSignupBtn) loginSignupBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => { 
        if (event.target === modal) closeModal(); 
    });

    // Tab switching logic
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(item => item.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            tab.classList.add('active');
            const targetContent = document.getElementById(tab.dataset.tab);
            if(targetContent) targetContent.classList.add('active');
        });
    });

    // Add form submission handler to prevent default behavior
    tabContents.forEach(content => {
        const form = content.querySelector('form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert(`Submitting ${content.id} form! (In a demo)`);
                closeModal();
            });
        }
    });


    // --- 6. Booking Confirmation Popup ---
    const bookNowButtons = document.querySelectorAll('.book-now-btn');
    const confirmationPopup = document.getElementById('confirmation-popup');
    
    if (bookNowButtons.length > 0 && confirmationPopup) {
        bookNowButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Show the popup by adding the 'show' class
                confirmationPopup.classList.add('show');
                
                // Remove the 'show' class after 3.5 seconds
                setTimeout(() => {
                    confirmationPopup.classList.remove('show');
                }, 3500);
            });
        });

        // Allow clicking the backdrop to dismiss the popup instantly
        confirmationPopup.addEventListener('click', (e) => {
            if (e.target === confirmationPopup) {
                confirmationPopup.classList.remove('show');
            }
        });
    }

    // --- 7. Smooth Scroll Navigation ---
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    const ctaButton = document.querySelector('.cta-button');
    const allScrollLinks = [...navLinks, ctaButton].filter(link => link && link.getAttribute('href').startsWith('#'));

    allScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

});