/* ============================================================
   MANGALAM HDPE PIPES — Interactive Logic
   ------------------------------------------------------------
   Sections:
     1. Sticky announcement bar (appears past first fold,
        hides on scroll-up)
     2. Image carousel (prev/next + thumbnail sync + autoplay)
     3. Image zoom on hover (magnifier lens + side preview)
     4. Mobile drawer toggle
     5. FAQ accordion (single-open behavior)
     6. Applications carousel (slide track)
     7. Manufacturing process tabs (Raw Material → Packaging)
   ============================================================ */

(function () {
    'use strict';

    /* ============ 1. STICKY ANNOUNCEMENT BAR ============
       Behavior (per spec):
       - Appears when user scrolls beyond the first fold (hero)
       - Sits ABOVE the main navigation bar
       - Disappears when scrolling back up
    ===================================================== */
    const stickyBar = document.getElementById('stickyBar');
    const siteHeader = document.getElementById('siteHeader');
    const hero = document.querySelector('.hero');

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateStickyBar() {
        const currentY = window.scrollY;
        const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 600;
        const scrollingDown = currentY > lastScrollY;
        const scrollingUp = currentY < lastScrollY;

        // Past first fold + scrolling down → show
        if (currentY > heroBottom && scrollingDown) {
            stickyBar.classList.add('visible');
            stickyBar.setAttribute('aria-hidden', 'false');
        }
        // Scrolling up OR back at top → hide
        else if (scrollingUp || currentY < heroBottom) {
            stickyBar.classList.remove('visible');
            stickyBar.setAttribute('aria-hidden', 'true');
        }

        // Header shadow on scroll
        if (currentY > 10) siteHeader.classList.add('scrolled');
        else siteHeader.classList.remove('scrolled');

        lastScrollY = currentY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateStickyBar);
            ticking = true;
        }
    }, { passive: true });


    /* ============ 2. PRODUCT IMAGE CAROUSEL ============ */
    const carouselImages = document.querySelectorAll('.carousel__image');
    const thumbs = document.querySelectorAll('.carousel__thumb');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const carouselMain = document.getElementById('carouselMain');
    let currentSlide = 0;
    const totalSlides = carouselImages.length;

    function goToSlide(index) {
        // Wrap index
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        carouselImages.forEach(img => img.classList.remove('active'));
        thumbs.forEach(t => t.classList.remove('active'));

        carouselImages[index].classList.add('active');
        thumbs[index].classList.add('active');
        currentSlide = index;

        // Update zoom preview source on slide change
        updateZoomImage();
    }

    prevBtn?.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn?.addEventListener('click', () => goToSlide(currentSlide + 1));

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const idx = parseInt(thumb.dataset.index, 10);
            goToSlide(idx);
        });
    });

    // Keyboard navigation
    carouselMain?.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
        if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    });

    // Touch swipe for mobile
    let touchStartX = 0;
    carouselMain?.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carouselMain?.addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        }
    }, { passive: true });


    /* ============ 3. IMAGE ZOOM ON HOVER ============
       Two-part effect:
       - A lens div follows cursor over the main image
       - A larger preview panel (positioned to the right)
         shows the magnified portion of the image
    ============================================ */
    const lens = document.getElementById('carouselLens');
    const zoomPreview = document.getElementById('carouselZoom');
    const ZOOM_LEVEL = 2.5;

    function getActiveImageSrc() {
        const active = document.querySelector('.carousel__image.active');
        return active ? active.src : '';
    }

    function updateZoomImage() {
        if (!zoomPreview) return;
        zoomPreview.style.backgroundImage = `url('${getActiveImageSrc()}')`;
    }
    updateZoomImage();

    function handleZoomMove(e) {
        if (!lens || !zoomPreview || !carouselMain) return;

        const rect = carouselMain.getBoundingClientRect();
        const lensSize = lens.offsetWidth;

        // Cursor position relative to image
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        // Constrain lens within image bounds
        let lensX = x - lensSize / 2;
        let lensY = y - lensSize / 2;
        lensX = Math.max(0, Math.min(lensX, rect.width - lensSize));
        lensY = Math.max(0, Math.min(lensY, rect.height - lensSize));

        lens.style.left = lensX + 'px';
        lens.style.top = lensY + 'px';

        // Background position of zoom preview (inverse-scaled)
        const bgX = (lensX / (rect.width - lensSize)) * 100;
        const bgY = (lensY / (rect.height - lensSize)) * 100;

        zoomPreview.style.backgroundSize = (rect.width * ZOOM_LEVEL) + 'px ' + (rect.height * ZOOM_LEVEL) + 'px';
        zoomPreview.style.backgroundPosition = `${bgX}% ${bgY}%`;
    }

    carouselMain?.addEventListener('mousemove', handleZoomMove);
    // Hide zoom preview when leaving the carousel area entirely
    carouselMain?.addEventListener('mouseleave', () => {
        if (zoomPreview) zoomPreview.style.opacity = '0';
    });
    carouselMain?.addEventListener('mouseenter', () => {
        if (zoomPreview && window.innerWidth > 1024) zoomPreview.style.opacity = '1';
    });


    /* ============ 4. MOBILE DRAWER ============ */
    const navToggle = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');

    navToggle?.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        drawer.setAttribute('aria-hidden', String(!open));
    });

    // Close drawer when a link is clicked
    drawer?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            drawer.classList.remove('open');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });


    /* ============ 5. FAQ ACCORDION (single-open) ============ */
    const faqItems = document.querySelectorAll('.faq__item');
    faqItems.forEach(item => {
        item.addEventListener('toggle', () => {
            if (item.open) {
                faqItems.forEach(other => {
                    if (other !== item) other.open = false;
                });
            }
        });
    });


    /* ============ 6. APPLICATIONS CAROUSEL ============ */
    const appsTrack = document.getElementById('appsTrack');
    const appPrev = document.getElementById('appPrev');
    const appNext = document.getElementById('appNext');
    let appsIndex = 0;

    function visibleCards() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 3;
        return 4;
    }

    function moveApps() {
        if (!appsTrack) return;
        const cards = appsTrack.children;
        if (!cards.length) return;
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(appsTrack).gap) || 20;
        const offset = appsIndex * (cardWidth + gap);
        appsTrack.style.transform = `translateX(-${offset}px)`;
    }

    appPrev?.addEventListener('click', () => {
        appsIndex = Math.max(0, appsIndex - 1);
        moveApps();
    });
    appNext?.addEventListener('click', () => {
        const max = Math.max(0, appsTrack.children.length - visibleCards());
        appsIndex = Math.min(max, appsIndex + 1);
        moveApps();
    });

    window.addEventListener('resize', () => {
        appsIndex = 0;
        moveApps();
    });


    /* ============ 7. MANUFACTURING PROCESS TABS ============ */
    const PROCESS_STEPS = [
        {
            title: 'High-Grade Raw Material Selection',
            desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
            list: ['PE100 grade material', 'Optimal molecular weight distribution'],
            img: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=600&q=80'
        },
        {
            title: 'Precision Extrusion',
            desc: 'Twin-screw extruders melt and shape the polymer with consistent throughput, ensuring uniform pipe walls and dimensions.',
            list: ['Temperature-controlled barrels', 'Vacuum-assisted melt flow'],
            img: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80'
        },
        {
            title: 'Controlled Cooling',
            desc: 'Spray cooling tanks rapidly stabilize the extruded pipe shape while preserving molecular integrity.',
            list: ['Multi-stage cooling zones', 'Dimensional stability assured'],
            img: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600&q=80'
        },
        {
            title: 'Precision Sizing',
            desc: 'Calibration tooling locks in the final outer diameter to tight tolerances across the full production run.',
            list: ['Laser-measured tolerances', 'Automated feedback control'],
            img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80'
        },
        {
            title: 'In-Line Quality Control',
            desc: 'Every pipe is checked in real time for diameter, wall thickness, and surface defects before it advances.',
            list: ['Ultrasonic wall scanning', 'Visual surface inspection'],
            img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80'
        },
        {
            title: 'Marking & Traceability',
            desc: 'Each pipe is laser-marked with batch, spec, and date so it can be traced through its entire service life.',
            list: ['Permanent laser marking', 'Full batch traceability'],
            img: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=600&q=80'
        },
        {
            title: 'Automated Cutting',
            desc: 'Pipes are cut to spec length with clean, square ends ready for fusion joining on site.',
            list: ['Programmable cut lengths', 'Square, burr-free ends'],
            img: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80'
        },
        {
            title: 'Secure Packaging',
            desc: 'Coils and lengths are bundled for safe transit, protecting the pipe from impact and UV exposure.',
            list: ['UV-resistant wrapping', 'Stacked for safe shipping'],
            img: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600&q=80'
        }
    ];

    const procTabs = document.querySelectorAll('.process__tab');
    const procTitle = document.getElementById('processTitle');
    const procDesc = document.getElementById('processDesc');
    const procList = document.getElementById('processList');
    const procImg = document.getElementById('processImg');

    function renderProcess(step) {
        const data = PROCESS_STEPS[step];
        if (!data) return;
        procTitle.textContent = data.title;
        procDesc.textContent = data.desc;
        procList.innerHTML = data.list
            .map(item => `<li><span class="dot"></span> ${item}</li>`)
            .join('');
        procImg.src = data.img;
        procImg.alt = data.title;
    }

    procTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            procTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderProcess(parseInt(tab.dataset.step, 10));
        });
    });


    /* ============ 8. SMOOTH SCROLL FOR ANCHOR LINKS ============
       Offset by sticky header so target isn't hidden behind nav.
    ============================================================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length < 2) return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            const headerH = siteHeader.offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

})();
