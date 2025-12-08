// Modern Portfolio JavaScript
$(document).ready(function() {
    
    // ===== Navbar Scroll Effect =====
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('#mainNav').addClass('scrolled');
        } else {
            $('#mainNav').removeClass('scrolled');
        }
    });

    // ===== Smooth Scrolling =====
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000, 'easeInOutCubic');
        }
    });

    // ===== Active Navigation Link =====
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop() + 100;
        
        $('section').each(function(i) {
            if ($(this).position().top <= scrollDistance && 
                $(this).position().top + $(this).outerHeight() > scrollDistance) {
                $('.nav-link').removeClass('active');
                $('.nav-link').eq(i).addClass('active');
            }
        });
    }).scroll();

    // ===== Scroll to Top Button =====
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#gototop').addClass('show');
        } else {
            $('#gototop').removeClass('show');
        }
    });

    $('#gototop').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'easeInOutCubic');
    });

    // ===== Animate Progress Bars on Scroll =====
    function animateProgressBars() {
        $('.modern-progress .progress-bar').each(function() {
            var $this = $(this);
            var width = $this.attr('aria-valuenow') + '%';
            
            if ($this.offset().top < $(window).scrollTop() + $(window).height() - 100) {
                $this.css('width', width);
            }
        });
    }

    $(window).on('scroll', animateProgressBars);
    animateProgressBars(); // Run on page load

    // ===== Form Validation with Bootstrap Validator =====
    if ($('#contact_form').length) {
        $('#contact_form').bootstrapValidator({
            feedbackIcons: {
                valid: 'fa fa-check-circle',
                invalid: 'fa fa-times-circle',
                validating: 'fa fa-spinner fa-spin'
            },
            fields: {
                first_name: {
                    validators: {
                        stringLength: {
                            min: 2,
                            message: 'Le prénom doit contenir au moins 2 caractères'
                        },
                        notEmpty: {
                            message: 'Veuillez saisir votre prénom'
                        }
                    }
                },
                last_name: {
                    validators: {
                        stringLength: {
                            min: 2,
                            message: 'Le nom doit contenir au moins 2 caractères'
                        },
                        notEmpty: {
                            message: 'Veuillez saisir votre nom'
                        }
                    }
                },
                email: {
                    validators: {
                        notEmpty: {
                            message: 'Veuillez saisir votre adresse email'
                        },
                        emailAddress: {
                            message: 'Veuillez saisir une adresse email valide'
                        }
                    }
                },
                phone: {
                    validators: {
                        regexp: {
                            regexp: /^[0-9\s\-\+\(\)]+$/,
                            message: 'Veuillez saisir un numéro de téléphone valide'
                        }
                    }
                },
                state: {
                    validators: {
                        notEmpty: {
                            message: 'Veuillez sélectionner votre région'
                        }
                    }
                },
                comment: {
                    validators: {
                        stringLength: {
                            min: 10,
                            max: 500,
                            message: 'Veuillez décrire votre projet (entre 10 et 500 caractères)'
                        },
                        notEmpty: {
                            message: 'Veuillez décrire votre projet'
                        }
                    }
                }
            }
        })
        .on('success.form.bv', function(e) {
            e.preventDefault();
            
            // Show success message
            $('#success_message').slideDown({
                opacity: "show"
            }, "slow");
            
            // Reset form
            $('#contact_form').data('bootstrapValidator').resetForm();
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                $('#success_message').slideUp();
            }, 5000);
            
            // Optional: Send form data via AJAX
            var $form = $(e.target);
            var formData = $form.serialize();
            
            // Here you would typically send the data to your server
            console.log('Form data:', formData);
            
            // Example AJAX call (uncomment and configure as needed):
            /*
            $.ajax({
                url: '/contact',
                type: 'POST',
                data: formData,
                success: function(response) {
                    console.log('Form submitted successfully');
                },
                error: function(xhr, status, error) {
                    console.error('Form submission error:', error);
                }
            });
            */
        });
    }

    // ===== Change Text Size =====
    $('#changeSize').on('click', function(e) {
        e.preventDefault();
        var currentSize = parseFloat($('body').css('font-size'));
        var newSize = currentSize === 16 ? 20 : 16;
        $('body').css('font-size', newSize + 'px');
        
        // Show notification
        showNotification('Taille du texte modifiée', 'success');
    });

    // ===== Change Background Theme =====
    var themes = [
        'url(img/images.jpeg)',
        'url(img/1.jpeg)',
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    ];
    var currentTheme = 0;

    $('#changeSize1').on('click', function(e) {
        e.preventDefault();
        currentTheme = (currentTheme + 1) % themes.length;
        $('body').css('background-image', themes[currentTheme]);
        
        // Show notification
        showNotification('Thème modifié', 'success');
    });

    // ===== Notification System =====
    function showNotification(message, type) {
        var notification = $('<div class="notification notification-' + type + '">' + message + '</div>');
        $('body').append(notification);
        
        setTimeout(function() {
            notification.addClass('show');
        }, 100);
        
        setTimeout(function() {
            notification.removeClass('show');
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ===== Parallax Effect for Hero Section =====
    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();
        var parallax = $('.hero-background');
        var speed = scrolled * 0.5;
        parallax.css('transform', 'translateY(' + speed + 'px)');
    });

    // ===== Carousel Auto-play Enhancement =====
    $('#myCarousel').carousel({
        interval: 5000,
        pause: 'hover'
    });

    // ===== Add Hover Effect to Carousel Items =====
    $('.carousel-inner .item').hover(
        function() {
            $(this).find('.project-overlay').css('opacity', '1');
        },
        function() {
            $(this).find('.project-overlay').css('opacity', '0');
        }
    );

    // ===== Intersection Observer for Fade-in Animations =====
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-visible');
                }
            });
        }, observerOptions);

        // Observe all sections
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }

    // ===== Add Loading Animation =====
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });

    // ===== Enhanced Input Focus Effects =====
    $('.modern-input').on('focus', function() {
        $(this).parent().addClass('input-focused');
    }).on('blur', function() {
        if (!$(this).val()) {
            $(this).parent().removeClass('input-focused');
        }
    });

    // ===== Mobile Menu Close on Link Click =====
    $('.nav-link').on('click', function() {
        if ($(window).width() < 768) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // ===== Add Ripple Effect to Buttons =====
    $('.btn-hero, .btn-submit').on('click', function(e) {
        var button = $(this);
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
        });
        
        button.append(ripple);
        
        setTimeout(function() {
            ripple.remove();
        }, 600);
    });

    // ===== Console Welcome Message =====
    console.log('%c👋 Bienvenue sur mon portfolio !', 'font-size: 20px; font-weight: bold; color: #6366f1;');
    console.log('%cDéveloppé avec ❤️ par Thomas Dachicourt', 'font-size: 14px; color: #64748b;');
});

// ===== Custom Easing Function =====
$.easing.easeInOutCubic = function(x, t, b, c, d) {
    if ((t /= d / 2) < 1) return c / 2 * t * t * t + b;
    return c / 2 * ((t -= 2) * t * t + 2) + b;
};
