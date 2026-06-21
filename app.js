/**
 * Saffron Inn Hotel Single-Page Website JavaScript
 * Pure Vanilla JS, high-performance, responsive animations & features
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Navbar Shrink Effect
  // ==========================================
  const header = document.getElementById('header');
  const scrollThreshold = 50;

  function checkHeaderScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', checkHeaderScroll);
  checkHeaderScroll(); // Check on load in case page is refreshed scrolled down


  // ==========================================
  // 2. Mobile Menu Toggle & Navigation Drawer
  // ==========================================
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.querySelector('.nav-mobile-drawer');
  const mobileLinks = document.querySelectorAll('.nav-mobile-link');

  function toggleMobileMenu() {
    const isOpen = mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open');
    mobileToggle.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', !isOpen);
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('open');
    mobileToggle.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  }

  mobileToggle.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close drawer if user clicks outside of it
  document.addEventListener('click', (e) => {
    if (mobileDrawer.classList.contains('open') && 
        !mobileDrawer.contains(e.target) && 
        !mobileToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });


  // ==========================================
  // 3. Smooth Scroll Active Link Highlight
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightActiveLink() {
    const scrollPosition = window.scrollY + 120; // offset for nav heights

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveLink);
  highlightActiveLink();


  // ==========================================
  // 4. Scroll-Triggered Fade-In Animations (Intersection Observer)
  // ==========================================
  const animatedElements = document.querySelectorAll('.scroll-fade');

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-fade-active');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, {
    threshold: 0.12, // Trigger when 12% of section is visible
    rootMargin: '0px 0px -40px 0px'
  });

  animatedElements.forEach(el => animationObserver.observe(el));


  // ==========================================
  // 5. Count-Up Stats Animation
  // ==========================================
  const countUpElements = document.querySelectorAll('.stat-number[data-target]');
  
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 1500; // ms
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic function
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);
      
      element.textContent = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    }
    
    requestAnimationFrame(updateCounter);
  }

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.5
  });

  countUpElements.forEach(el => statsObserver.observe(el));


  // ==========================================
  // 6. Testimonial Slider / Carousel Logic
  // ==========================================
  const slides = document.querySelectorAll('.review-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.querySelector('.arrow-prev');
  const nextBtn = document.querySelector('.arrow-next');
  const slider = document.getElementById('reviews-slider');
  
  let currentSlide = 0;
  const slideCount = slides.length;
  let slideInterval;

  function updateSliderPosition() {
    slider.style.transform = `translateX(-${currentSlide * 33.333}%)`;
    
    // Update active slide class
    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update active dot
    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    updateSliderPosition();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateSliderPosition();
  }

  function goToSlide(index) {
    currentSlide = index;
    updateSliderPosition();
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
  }

  if (nextBtn && prevBtn && slider) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoplay(); // Reset timer
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoplay(); // Reset timer
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goToSlide(idx);
        startAutoplay(); // Reset timer
      });
    });

    // Pause autoplay on hover
    const sliderContainer = document.querySelector('.reviews-slider-container');
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }


  // ==========================================
  // 7. Booking Button Form Auto-selection
  // ==========================================
  const bookingButtons = document.querySelectorAll('.select-room-btn');
  const roomSelect = document.getElementById('form-room');

  bookingButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const roomCategoryName = button.getAttribute('data-room');
      if (roomCategoryName && roomSelect) {
        roomSelect.value = roomCategoryName;
      }
    });
  });


  // ==========================================
  // 8. Gallery Lightbox Logic
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  
  let currentGalleryIndex = 0;
  const gallerySources = [];
  const galleryCaptions = [];

  // Populate gallery metadata
  galleryItems.forEach((item, index) => {
    gallerySources.push(item.getAttribute('data-src'));
    const imgEl = item.querySelector('img');
    galleryCaptions.push(imgEl ? imgEl.getAttribute('alt') : 'Saffron Inn Property');
    
    // Add click event
    item.addEventListener('click', () => {
      openLightbox(index);
    });

    // Support trigger by Enter key (accessibility)
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        openLightbox(index);
      }
    });
  });

  function openLightbox(index) {
    currentGalleryIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop page scroll
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto'; // Restore scroll
  }

  function updateLightboxContent() {
    lightboxImg.src = gallerySources[currentGalleryIndex];
    lightboxCaption.textContent = galleryCaptions[currentGalleryIndex];
  }

  function navigateLightboxNext() {
    currentGalleryIndex = (currentGalleryIndex + 1) % gallerySources.length;
    updateLightboxContent();
  }

  function navigateLightboxPrev() {
    currentGalleryIndex = (currentGalleryIndex - 1 + gallerySources.length) % gallerySources.length;
    updateLightboxContent();
  }

  if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', navigateLightboxNext);
    lightboxPrev.addEventListener('click', navigateLightboxPrev);

    // Close lightbox on click outside the image content
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
      }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightboxNext();
      } else if (e.key === 'ArrowLeft') {
        navigateLightboxPrev();
      }
    });
  }


  // ==========================================
  // 9. Booking Form Validation & Submission Dialog
  // ==========================================
  const bookingForm = document.getElementById('booking-form');
  const checkinInput = document.getElementById('form-checkin');
  const checkoutInput = document.getElementById('form-checkout');

  // Set minimum dates to today/tomorrow
  const today = new Date();
  const yyyy = today.getFullYear();
  let mm = today.getMonth() + 1; // Months start at 0
  let dd = today.getDate();

  if (mm < 10) mm = '0' + mm;
  if (dd < 10) dd = '0' + dd;

  const todayFormatted = yyyy + '-' + mm + '-' + dd;
  
  if (checkinInput && checkoutInput) {
    checkinInput.min = todayFormatted;
    
    // Check-in listener to update check-out minimum boundary
    checkinInput.addEventListener('change', () => {
      checkoutInput.min = checkinInput.value;
      if (checkoutInput.value && checkoutInput.value < checkinInput.value) {
        checkoutInput.value = checkinInput.value;
      }
    });
  }

  // Form Fields Helper
  function validateField(inputEl, condition, errorElId) {
    const parent = inputEl.closest('.form-group');
    if (condition) {
      parent.classList.remove('error');
      return true;
    } else {
      parent.classList.add('error');
      return false;
    }
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = document.getElementById('form-name').value.trim();
      const phoneVal = document.getElementById('form-phone').value.trim();
      const emailVal = document.getElementById('form-email').value.trim();
      const checkinVal = checkinInput.value;
      const checkoutVal = checkoutInput.value;
      const roomVal = roomSelect.value;
      
      // Validation tests
      const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const isNameValid = validateField(
        document.getElementById('form-name'),
        nameVal.length >= 3,
        'name-error'
      );

      const isPhoneValid = validateField(
        document.getElementById('form-phone'),
        phoneRegex.test(phoneVal),
        'phone-error'
      );

      const isEmailValid = validateField(
        document.getElementById('form-email'),
        emailRegex.test(emailVal),
        'email-error'
      );

      const isCheckinValid = validateField(
        checkinInput,
        checkinVal !== '',
        'checkin-error'
      );

      const isCheckoutValid = validateField(
        checkoutInput,
        checkoutVal !== '' && checkoutVal >= checkinVal,
        'checkout-error'
      );

      if (isNameValid && isPhoneValid && isEmailValid && isCheckinValid && isCheckoutValid) {
        // Show success modal & customize parameters
        document.getElementById('success-user-name').textContent = nameVal;
        document.getElementById('success-room-type').textContent = roomVal !== 'Select Room Category' ? roomVal : 'Standard AC';
        
        // Format dates nicely
        const inDate = new Date(checkinVal).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
        const outDate = new Date(checkoutVal).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
        
        document.getElementById('success-checkin-date').textContent = inDate;
        document.getElementById('success-checkout-date').textContent = outDate;
        document.getElementById('success-phone').textContent = phoneVal;
        document.getElementById('success-email').textContent = emailVal;

        const successDialog = document.getElementById('success-dialog');
        successDialog.classList.add('active');
        successDialog.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Reset form
        bookingForm.reset();
      }
    });

    // Close Success dialog
    const successClose = document.querySelector('.success-close-btn');
    const successDialog = document.getElementById('success-dialog');

    if (successClose && successDialog) {
      successClose.addEventListener('click', () => {
        successDialog.classList.remove('active');
        successDialog.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
      });

      successDialog.addEventListener('click', (e) => {
        if (e.target === successDialog) {
          successDialog.classList.remove('active');
          successDialog.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = 'auto';
        }
      });
    }
  }

});
