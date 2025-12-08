// Modern Portfolio JavaScript
$(document).ready(function() {
  
  // Smooth scroll for navigation links
  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    var target = $(this.getAttribute('href'));
    if (target.length) {
      $('html, body').stop().animate({
        scrollTop: target.offset().top - 70
      }, 1000, 'easeInOutExpo');
    }
  });

  // Show/hide back to top button
  $(window).scroll(function() {
    if ($(this).scrollTop() > 300) {
      $('#gototop').addClass('visible');
    } else {
      $('#gototop').removeClass('visible');
    }
  });

  // Animate progress bars on scroll
  function animateProgressBars() {
    $('.progress-bar').each(function() {
      var $this = $(this);
      var width = $this.attr('aria-valuenow');
      
      if (!$this.data('animated')) {
        var observer = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              $this.css('width', width + '%');
              $this.data('animated', true);
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.5 });
        
        observer.observe($this[0]);
      }
    });
  }

  // Initialize progress bar animation
  animateProgressBars();

  // Navbar background on scroll
  $(window).scroll(function() {
    if ($(window).scrollTop() > 50) {
      $('#mainNav').css({
        'background': 'rgba(255, 255, 255, 0.98)',
        'box-shadow': '0 2px 30px rgba(0, 0, 0, 0.15)'
      });
    } else {
      $('#mainNav').css({
        'background': 'rgba(255, 255, 255, 0.95)',
        'box-shadow': '0 2px 20px rgba(0, 0, 0, 0.1)'
      });
    }
  });

  // Parallax effect for hero section
  $(window).scroll(function() {
    var scrolled = $(window).scrollTop();
    var parallax = $('.hero-section');
    var speed = scrolled * 0.5;
    parallax.css('transform', 'translateY(' + speed + 'px)');
  });

  // Add animation to elements on scroll
  function animateOnScroll() {
    $('.fade-in, .fade-in-delay, .fade-in-delay-2').each(function() {
      var elementTop = $(this).offset().top;
      var elementBottom = elementTop + $(this).outerHeight();
      var viewportTop = $(window).scrollTop();
      var viewportBottom = viewportTop + $(window).height();

      if (elementBottom > viewportTop && elementTop < viewportBottom) {
        $(this).addClass('animated');
      }
    });
  }

  $(window).on('scroll', animateOnScroll);
  animateOnScroll();

  // Carousel hover pause
  $('#myCarousel').hover(
    function() {
      $(this).carousel('pause');
    },
    function() {
      $(this).carousel('cycle');
    }
  );

  // Form validation enhancement
  $('#contact_form input, #contact_form textarea').on('blur', function() {
    if ($(this).val().trim() !== '') {
      $(this).addClass('has-value');
    } else {
      $(this).removeClass('has-value');
    }
  });

  // Add ripple effect to buttons
  $('.btn-hero, .btn-submit').on('click', function(e) {
    var ripple = $('<span class="ripple"></span>');
    var rect = this.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    var x = e.clientX - rect.left - size / 2;
    var y = e.clientY - rect.top - size / 2;
    
    ripple.css({
      width: size,
      height: size,
      left: x,
      top: y
    }).appendTo(this);
    
    setTimeout(function() {
      ripple.remove();
    }, 600);
  });

  // Typing effect for hero title (optional enhancement)
  function typeWriter(element, text, speed = 100) {
    var i = 0;
    element.text('');
    function type() {
      if (i < text.length) {
        element.text(element.text() + text.charAt(i));
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }

  // Initialize typing effect if needed
  // var titleText = $('#portfolio-title').text();
  // typeWriter($('#portfolio-title'), titleText, 50);

  // Add loading animation
  $(window).on('load', function() {
    $('body').addClass('loaded');
  });

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section').forEach(function(section) {
    observer.observe(section);
  });

  // Add CSS for ripple effect
  $('<style>').prop('type', 'text/css').html(`
    .btn-hero, .btn-submit {
      position: relative;
      overflow: hidden;
    }
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    }
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    .fade-in-visible {
      animation: fadeInUp 0.8s ease forwards;
    }
    body.loaded {
      opacity: 1;
    }
  `).appendTo('head');

  // Console message
  console.log('%c Portfolio de Thomas Dachicourt ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff; padding: 10px; font-size: 16px; font-weight: bold;');
  console.log('%c Développeur Web en formation chez Simplon ', 'color: #667eea; font-size: 14px;');
});

// Easing function for smooth animations
jQuery.easing.jswing = jQuery.easing.swing;
jQuery.extend(jQuery.easing, {
  easeInOutExpo: function(x, t, b, c, d) {
    if (t === 0) return b;
    if (t === d) return b + c;
    if ((t /= d / 2) < 1) return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
    return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
  }
});