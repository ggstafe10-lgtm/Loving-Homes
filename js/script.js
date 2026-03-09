document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    
    (function(){
        if (typeof emailjs !== 'undefined') {
            emailjs.init("fnRjxg2YSKBTBB0c4");
        }
    })();

    // Email form for contact page only
    const contactFormElement = document.getElementById("contactForm");
    if (contactFormElement) {
        contactFormElement.addEventListener("submit", function(e) {
            e.preventDefault();

            // Validate form data
            const nameField = document.getElementById("name");
            const emailField = document.getElementById("email");
            const phoneField = document.getElementById("phone");
            const messageField = document.getElementById("message");

            if (!nameField || !emailField || !messageField) {
                console.error("Contact form fields not found");
                alert("حدث خطأ في تحميل النموذج");
                return;
            }

            const name = nameField.value.trim();
            const email = emailField.value.trim();
            const phone = phoneField ? phoneField.value.trim() : "";
            const message = messageField.value.trim();

            // Basic validation
            if (!name || !email || !message) {
                alert("الرجاء ملء جميع الحقول المطلوبة");
                return;
            }

            const params = {
                from_name: name,
                from_email: email,
                phone: phone || "غير محدد",
                message: message,
                to_email: "waseem@lovinghomes.com"
            };

            // Show loading state
            const submitBtn = contactFormElement.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = "جاري الإرسال...";

            emailjs.send("service_bioev4b", "template_1u5psdv", params)
                .then(function(response) {
                    console.log("Email sent successfully:", response);
                    alert("تم إرسال الرسالة بنجاح! سنتواصل معك قريباً");
                    contactFormElement.reset();
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                })
                .catch(function(error) {
                    console.error("EmailJS Error:", error);
                    console.error("Error Status:", error.status);
                    console.error("Error Text:", error.text);
                    alert("حدث خطأ في إرسال الرسالة. الرجاء المحاولة لاحقاً أو الاتصال بنا مباشرة");
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                });
        });
    }


    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // Text resizing (A+ / A-) - Desktop & Mobile
    const increaseBtn = document.getElementById('fontIncrease');
    const decreaseBtn = document.getElementById('fontDecrease');
    const increaseBtnMobile = document.getElementById('fontIncreaseMobile');
    const decreaseBtnMobile = document.getElementById('fontDecreaseMobile');
    const root = document.documentElement;
    
    function setFontSize(size) {
        root.style.fontSize = size + 'px';
        localStorage.setItem('fontSize', size);
    }
    
    function adjustFont(delta) {
        let current = parseInt(getComputedStyle(root).fontSize);
        if (isNaN(current)) current = 16;
        const newSize = Math.max(12, Math.min(24, current + delta));
        setFontSize(newSize);
    }
    
    if (increaseBtn) increaseBtn.addEventListener('click', () => adjustFont(1));
    if (decreaseBtn) decreaseBtn.addEventListener('click', () => adjustFont(-1));
    if (increaseBtnMobile) increaseBtnMobile.addEventListener('click', () => adjustFont(1));
    if (decreaseBtnMobile) decreaseBtnMobile.addEventListener('click', () => adjustFont(-1));
    
    // restore font size
    const savedSize = localStorage.getItem('fontSize');
    if (savedSize) setFontSize(Number(savedSize));

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const pkg = document.getElementById('package').value;
            const messageText = document.getElementById('message').value;
            const subject = encodeURIComponent(`استفسار ${pkg ? '(' + pkg + ')' : ''}`);
            const body = encodeURIComponent(`الاسم: ${name}\nالهاتف: ${phone}\n\n${messageText}`);
            window.location.href = `mailto:waseem@lovinghomes.com?subject=${subject}&body=${body}`;
            contactForm.reset();
        });
    }

    // Booking form submission (for booking page)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const ownerName = document.getElementById('ownerName').value;
            const petName = document.getElementById('petName').value;
            const pkg = document.getElementById('package').value;
            const days = document.getElementById('numDays').value;
            const cost = document.getElementById('totalCost').value;
            let message = `شكراً لك ${ownerName}! تم استلام حجزك لـ ${petName}.`;
            if (pkg) message += ` الباقة: ${pkg}.`;
            if (days) message += ` عدد الأيام: ${days}.`;
            if (cost) message += ` التكلفة الإجمالية: ${cost}.`;
            message += ' سنتواصل معك قريباً لتأكيد الحجز.';
            alert(message);
            bookingForm.reset();
        });
    }

    // helper inputs for booking cost calculation
    const packageSelect = document.getElementById('package');
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    const numDaysInput = document.getElementById('numDays');
    const costInput = document.getElementById('totalCost');

    function calculateBookingCosts() {
        // Only calculate if we're on booking page
        if (!packageSelect || !checkInInput || !checkOutInput) return;

        const pkgVal = packageSelect.value;
        const checkIn = checkInInput.value;
        const checkOut = checkOutInput.value;
        let days = 0;
        
        if (checkIn && checkOut) {
            const d1 = new Date(checkIn);
            const d2 = new Date(checkOut);
            
            // Check if dates are valid
            if (!isNaN(d1.getTime()) && !isNaN(d2.getTime())) {
                days = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
                if (days < 0) days = 0;
                if (days === 0 && d1.getTime() !== d2.getTime()) days = 1; // Minimum 1 day
                if (numDaysInput) numDaysInput.value = days;
            }
        }

        let price = 0;
        switch(pkgVal) {
            case 'premium':
                price = 700;
                break;
            case 'classic':
                price = 500;
                break;
            case 'daily':
                price = 200;
                break;
            default:
                price = 0;
        }

        const total = price * days;
        if (costInput) {
            if (days > 0 && price > 0) {
                costInput.value = '$' + total;
            } else {
                costInput.value = '';
            }
        }
    }

    // Only attach event listeners if we're on booking page
    if (packageSelect) {
        packageSelect.addEventListener('change', calculateBookingCosts);
    }
    if (checkInInput) {
        checkInInput.addEventListener('change', calculateBookingCosts);
    }
    if (checkOutInput) {
        checkOutInput.addEventListener('change', calculateBookingCosts);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Package selection alert (for packages page)
    const selectBtns = document.querySelectorAll('.select-package-btn');
    selectBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const packageName = this.getAttribute('data-package');
            window.location.href = 'booking.html?package=' + packageName;
        });
    });

    // if on booking page or if parameters present, prefill and compute
    if (document.getElementById('package')) {
        applyPackageFromQuery();
        calculateBookingCosts();
    }

    // prepare dark mode toggle
    initDarkMode();

    // initialize enhanced sidebar interactions if present
    initSidebarInteractions();
});



// fills the package select on booking page from URL query
function applyPackageFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    if (pkg) {
        const select = document.getElementById('package');
        if (select) select.value = pkg;
    }
}

// handles dark mode toggle and persistence
function initDarkMode() {
    const body = document.body;
    const toggle = document.getElementById('darkModeBtn');
    const toggleMobile = document.getElementById('darkModeBtnMobile');
    const icon = toggle ? toggle.querySelector('i') : null;
    const iconMobile = toggleMobile ? toggleMobile.querySelector('i') : null;
    const current = localStorage.getItem('darkMode');
    if (current === 'enabled') {
        body.classList.add('dark');
        body.style.backgroundColor = '#64B5F6';
        if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
        if (iconMobile) { iconMobile.classList.remove('fa-moon'); iconMobile.classList.add('fa-sun'); }
    }
    
    function toggleDarkMode() {
        body.classList.toggle('dark');
        if (body.classList.contains('dark')) {
            localStorage.setItem('darkMode','enabled');
            body.style.backgroundColor = '#64B5F6';
            if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
            if (iconMobile) { iconMobile.classList.remove('fa-moon'); iconMobile.classList.add('fa-sun'); }
        } else {
            localStorage.setItem('darkMode','disabled');
            body.style.backgroundColor = '';
            if (icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
            if (iconMobile) { iconMobile.classList.remove('fa-sun'); iconMobile.classList.add('fa-moon'); }
        }
    }
    
    if (toggle) {
        toggle.addEventListener('click', toggleDarkMode);
    }
    if (toggleMobile) {
        toggleMobile.addEventListener('click', toggleDarkMode);
    }
}


// sidebar interaction helpers for services page
function initSidebarInteractions() {
    const sidebars = document.querySelectorAll('.services-sidebar');
    sidebars.forEach(sidebar => {
        const items = sidebar.querySelectorAll('ul > li');
        items.forEach((li, idx) => {
            li.classList.add('reveal-item');
            li.style.animationDelay = `${idx * 0.08}s`;
        });

        // create or reuse indicator
        let indicator = sidebar.querySelector('.sidebar-indicator');
        if (!indicator) {
            indicator = document.createElement('span');
            indicator.className = 'sidebar-indicator';
            sidebar.appendChild(indicator);
        }

        const moveIndicator = (targetLi) => {
            if (!targetLi) return;
            const offsetTop = targetLi.offsetTop;
            const height = targetLi.offsetHeight;
            indicator.style.transform = `translateY(${offsetTop}px)`;
            indicator.style.height = height + 'px';
        };

        const currentPage = window.location.pathname.split('/').pop();
        let activeLi = sidebar.querySelector(`a[href="${currentPage}"]`);
        if (activeLi) activeLi = activeLi.parentElement;
        if (!activeLi) activeLi = items[0];
        moveIndicator(activeLi);

        items.forEach(li => {
            const a = li.querySelector('a');
            if (!a) return;
            a.addEventListener('click', (e) => {
                createRipple(e);
                moveIndicator(li);
            });
        });

        const headers = sidebar.querySelectorAll('h3');
        headers.forEach(h3 => {
            const next = h3.nextElementSibling;
            if (next && next.tagName === 'UL') {
                next.style.maxHeight = next.scrollHeight + 'px';
                h3.addEventListener('click', () => {
                    const isCollapsed = next.classList.toggle('collapsed');
                    h3.classList.toggle('collapsed', isCollapsed);
                    if (isCollapsed) {
                        next.style.maxHeight = '0';
                    } else {
                        next.style.maxHeight = next.scrollHeight + 'px';
                    }
                });
            }
        });
    });
}

function createRipple(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const circle = document.createElement('span');
    circle.className = 'ripple';
    const d = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = d + 'px';
    circle.style.left = e.clientX - rect.left - d/2 + 'px';
    circle.style.top = e.clientY - rect.top - d/2 + 'px';
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
}
