const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
const page = document.getElementById('page');

if (menuToggle && siteNav) {
    const setMenuOpen = (open) => {
        siteNav.classList.toggle('open', open);
        menuToggle.classList.toggle('open', open);
        if (page) {
            page.classList.toggle('menu-open', open);
        }
        document.body.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    menuToggle.addEventListener('click', () => {
        setMenuOpen(!siteNav.classList.contains('open'));
    });

    siteNav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('#menu-toggle') && !event.target.closest('.site-nav')) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && siteNav.classList.contains('open')) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
}

// Contact page form (only present on contact.html)
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');
const contactCancel = document.getElementById('contact-cancel');

if (contactForm && contactSuccess) {
    contactCancel.addEventListener('click', () => {
        contactForm.reset();
    });

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        contactForm.hidden = true;
        contactSuccess.hidden = false;
    });
}

// Gallery Show More / Show Less (only present on gallery.html)
const galleryToggle = document.getElementById('gallery-toggle');

if (galleryToggle) {
    const extraItems = document.querySelectorAll('.gallery-item.is-extra');
    const downArrow = document.getElementById('gallery-down-arrow');

    galleryToggle.addEventListener('click', () => {
        const expanded = galleryToggle.getAttribute('aria-expanded') === 'true';
        extraItems.forEach((item) => item.classList.toggle('revealed', !expanded));
        galleryToggle.setAttribute('aria-expanded', String(!expanded));
        galleryToggle.textContent = expanded ? 'Show More' : 'Show Less';
        if (downArrow) {
            downArrow.classList.toggle('visible', !expanded);
            downArrow.setAttribute('aria-label', expanded ? 'Go to Show Less button' : 'Go to Show Less button');
        }
        if (expanded) {
            galleryToggle.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    if (downArrow) {
        downArrow.addEventListener('click', () => {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            galleryToggle.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
            window.setTimeout(() => galleryToggle.focus({ preventScroll: true }), reduceMotion ? 0 : 900);
        });
    }
}

// Gallery lightbox: click a photo to view it full-size (only on gallery.html)
const lightbox = document.getElementById('lightbox');

if (lightbox) {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let lightboxList = [];
    let lightboxIndex = 0;
    let lightboxOpener = null;

    const showLightboxItem = () => {
        const btn = lightboxList[lightboxIndex];
        lightboxImg.src = btn.dataset.full;
        lightboxImg.alt = btn.dataset.caption;
        lightboxCaption.textContent = btn.dataset.caption + '  (' + (lightboxIndex + 1) + ' / ' + lightboxList.length + ')';
    };

    const setLightboxOpen = (open, opener) => {
        lightbox.classList.toggle('open', open);
        lightbox.setAttribute('aria-hidden', String(!open));
        document.body.classList.toggle('lightbox-open', open);
        if (open) {
            lightboxOpener = opener;
            showLightboxItem();
            lightboxClose.focus();
        } else {
            lightboxImg.src = '';
            if (lightboxOpener) lightboxOpener.focus();
        }
    };

    document.querySelectorAll('.gallery-open').forEach((btn) => {
        btn.addEventListener('click', () => {
            lightboxList = [...document.querySelectorAll('.gallery-item')]
                .filter((item) => getComputedStyle(item).display !== 'none')
                .map((item) => item.querySelector('.gallery-open'));
            lightboxIndex = lightboxList.indexOf(btn);
            setLightboxOpen(true, btn);
        });
    });

    lightboxClose.addEventListener('click', () => setLightboxOpen(false));
    lightboxPrev.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length;
        showLightboxItem();
    });
    lightboxNext.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % lightboxList.length;
        showLightboxItem();
    });

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) setLightboxOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (!lightbox.classList.contains('open')) return;
        if (event.key === 'Escape') {
            setLightboxOpen(false);
        } else if (event.key === 'ArrowLeft') {
            lightboxPrev.click();
        } else if (event.key === 'ArrowRight') {
            lightboxNext.click();
        } else if (event.key === 'Tab') {
            const focusable = [lightboxClose, lightboxPrev, lightboxNext];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
}

