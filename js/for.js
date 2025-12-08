/* ============================================
   🚀 PORTFOLIO MODERNE - JAVASCRIPT
   ============================================ */

// Attendre que le DOM soit chargé
$(document).ready(function() {
  
  // ============================================
  // LOADER
  // ============================================
  setTimeout(function() {
    $('#loader').addClass('hidden');
  }, 1500);

  // ============================================
  // PARTICLES BACKGROUND
  // ============================================
  function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['#6366f1', '#ec4899', '#14b8a6', '#818cf8', '#f43f5e'];
    
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = Math.random() * 10 + 5 + 'px';
      particle.style.height = particle.style.width;
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particle.style.animationDuration = Math.random() * 20 + 10 + 's';
      particle.style.animationDelay = Math.random() * 20 + 's';
      particlesContainer.appendChild(particle);
    }
  }
  
  createParticles();

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================
  $(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
      $('.navbar').addClass('scrolled');
    } else {
      $('.navbar').removeClass('scrolled');
    }
    
    // Show/hide go to top button
    if ($(this).scrollTop() > 300) {
      $('#gototop').fadeIn(300);
    } else {
      $('#gototop').fadeOut(300);
    }
  });

  // ============================================
  // SMOOTH SCROLL
  // ============================================
  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    
    if (target.length) {
      $('html, body').animate({
        scrollTop: target.offset().top - 80
      }, 800, 'easeInOutQuart');
    }
  });

  // jQuery easing extension
  $.extend($.easing, {
    easeInOutQuart: function(x, t, b, c, d) {
      if ((t /= d / 2) < 1) return c / 2 * t * t * t * t + b;
      return -c / 2 * ((t -= 2) * t * t * t - 2) + b;
    }
  });

  // ============================================
  // FADE IN ON SCROLL
  // ============================================
  function checkFadeIn() {
    const windowHeight = $(window).height();
    const scrollTop = $(window).scrollTop();
    
    $('.fade-in').each(function() {
      const elementTop = $(this).offset().top;
      const elementVisible = 150;
      
      if (elementTop < scrollTop + windowHeight - elementVisible) {
        $(this).addClass('visible');
      }
    });
  }
  
  // Initial check
  checkFadeIn();
  
  // Check on scroll
  $(window).scroll(checkFadeIn);

  // ============================================
  // PROGRESS BARS ANIMATION
  // ============================================
  function animateProgressBars() {
    $('.progress-bar').each(function() {
      const bar = $(this);
      const width = bar.css('width');
      
      // Reset width
      bar.css('width', '0');
      
      // Animate to target width
      setTimeout(function() {
        bar.css('width', width);
      }, 500);
    });
  }

  // Trigger animation when skills section is visible
  let progressAnimated = false;
  $(window).scroll(function() {
    const skillsSection = $('#fin');
    
    if (skillsSection.length && !progressAnimated) {
      const sectionTop = skillsSection.offset().top;
      const windowBottom = $(window).scrollTop() + $(window).height();
      
      if (windowBottom > sectionTop + 200) {
        animateProgressBars();
        progressAnimated = true;
      }
    }
  });

  // ============================================
  // CAROUSEL CUSTOM OPTIONS
  // ============================================
  $('#myCarousel').carousel({
    interval: 5000,
    pause: 'hover'
  });

  // Keyboard navigation for carousel
  $(document).keydown(function(e) {
    if (e.keyCode === 37) { // Left arrow
      $('#myCarousel').carousel('prev');
    } else if (e.keyCode === 39) { // Right arrow
      $('#myCarousel').carousel('next');
    }
  });

  // ============================================
  // FORM VALIDATION & SUBMISSION
  // ============================================
  $('#contact_form').on('submit', function(e) {
    e.preventDefault();
    
    // Simple validation
    let isValid = true;
    const requiredFields = $(this).find('[required]');
    
    requiredFields.each(function() {
      if (!$(this).val().trim()) {
        isValid = false;
        $(this).css('border-color', '#f43f5e');
        
        // Shake animation
        $(this).addClass('shake');
        setTimeout(() => {
          $(this).removeClass('shake');
        }, 500);
      } else {
        $(this).css('border-color', '');
      }
    });
    
    // Email validation
    const emailField = $(this).find('input[name="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailField.val() && !emailRegex.test(emailField.val())) {
      isValid = false;
      emailField.css('border-color', '#f43f5e');
    }
    
    if (isValid) {
      // Show success message with animation
      $('#success_message').slideDown(500);
      
      // Reset form
      setTimeout(function() {
        $('#contact_form')[0].reset();
      }, 1000);
      
      // Hide success message after 5 seconds
      setTimeout(function() {
        $('#success_message').slideUp(500);
      }, 5000);
    }
  });

  // Remove error styling on focus
  $('#contact_form input, #contact_form textarea, #contact_form select').on('focus', function() {
    $(this).css('border-color', '');
  });

  // ============================================
  // DROPDOWN MENU OPTIONS
  // ============================================
  
  // Change text size
  $('#changeSize').click(function(e) {
    e.preventDefault();
    $('html').toggleClass('large-text');
    
    if ($('html').hasClass('large-text')) {
      $('html').css('font-size', '18px');
    } else {
      $('html').css('font-size', '16px');
    }
  });

  // Change background
  let bgChanged = false;
  $('#changeSize1').click(function(e) {
    e.preventDefault();
    
    if (!bgChanged) {
      $('body').css({
        'background': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
      });
      bgChanged = true;
    } else {
      $('body').css({
        'background': 'linear-gradient(135deg, #0c0c1e 0%, #1a1a3e 50%, #0c0c1e 100%)'
      });
      bgChanged = false;
    }
  });

  // ============================================
  // TYPING EFFECT FOR HERO TITLE
  // ============================================
  function typeWriter(element, text, speed) {
    let i = 0;
    element.empty();
    
    function type() {
      if (i < text.length) {
        element.append(text.charAt(i));
        i++;
        setTimeout(type, speed);
      }
    }
    
    type();
  }

  // ============================================
  // MOUSE CURSOR GLOW EFFECT
  // ============================================
  $(document).mousemove(function(e) {
    const x = e.clientX;
    const y = e.clientY;
    
    // Update CSS custom property for glow effect
    document.documentElement.style.setProperty('--mouse-x', x + 'px');
    document.documentElement.style.setProperty('--mouse-y', y + 'px');
  });

  // ============================================
  // PARALLAX EFFECT
  // ============================================
  $(window).scroll(function() {
    const scrolled = $(this).scrollTop();
    
    // Parallax for hero section
    $('#home h1').css('transform', 'translateY(' + scrolled * 0.3 + 'px)');
    $('#home #presentation').css('transform', 'translateY(' + scrolled * 0.2 + 'px)');
  });

  // ============================================
  // NAVBAR ACTIVE STATE
  // ============================================
  $(window).scroll(function() {
    const scrollPos = $(this).scrollTop();
    
    $('section').each(function() {
      const top = $(this).offset().top - 100;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');
      
      if (scrollPos >= top && scrollPos < bottom) {
        $('nav a').removeClass('active');
        $('nav a[href="#' + id + '"]').addClass('active');
      }
    });
  });

  // ============================================
  // IMAGE LAZY LOADING
  // ============================================
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));

  // ============================================
  // RIPPLE EFFECT ON BUTTONS
  // ============================================
  $('.btn, .btn-gradient').on('click', function(e) {
    const button = $(this);
    const ripple = $('<span class="ripple"></span>');
    
    const x = e.pageX - button.offset().left;
    const y = e.pageY - button.offset().top;
    
    ripple.css({
      top: y + 'px',
      left: x + 'px'
    });
    
    button.append(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });

  // ============================================
  // TOOLTIP INITIALIZATION
  // ============================================
  $('[data-toggle="tooltip"]').tooltip();

  // ============================================
  // COUNTER ANIMATION
  // ============================================
  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.text(Math.floor(current));
    }, 30);
  }

  // ============================================
  // PRELOAD IMAGES
  // ============================================
  function preloadImages() {
    const images = [
      'img/cap.png',
      'img/cap2.png',
      'img/bqr.png',
      'img/visageb.png',
      'img/CH.png',
      'img/pal.png',
      'img/fcb.jpg'
    ];
    
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }
  
  preloadImages();

  // ============================================
  // CONSOLE EASTER EGG
  // ============================================
  console.log('%c✨ Portfolio de Thomas Dachicourt ✨', 
    'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; padding: 10px 20px; border-radius: 10px; font-size: 16px; font-weight: bold;');
  console.log('%c🚀 Bienvenue sur mon portfolio !', 
    'color: #6366f1; font-size: 14px;');

});

// ============================================
// CSS SHAKE ANIMATION (added via JS)
// ============================================
const style = document.createElement('style');
style.textContent = `
  .shake {
    animation: shake 0.5s ease-in-out;
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }
  
  .ripple {
    position: absolute;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple-effect 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-effect {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .btn, .btn-gradient {
    position: relative;
    overflow: hidden;
  }
`;
document.head.appendChild(style);
