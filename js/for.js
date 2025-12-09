/* ========================================
   MAGNIFICENT PORTFOLIO - JAVASCRIPT ENHANCEMENTS
   ======================================== */

$(document).ready(function() {
	
	// ========================================
	// SMOOTH SCROLL ANIMATIONS ON LOAD
	// ========================================
	
	// Fade in hero section
	setTimeout(function() {
		$('#home').css({
			'opacity': '0',
			'transform': 'translateY(30px)'
		}).animate({
			'opacity': '1'
		}, 1000).css('transform', 'translateY(0)');
	}, 100);
	
	// ========================================
	// SCROLL ANIMATIONS FOR SECTIONS
	// ========================================
	
	function animateOnScroll() {
		$('.animate-on-scroll').each(function() {
			var elementTop = $(this).offset().top;
			var elementBottom = elementTop + $(this).outerHeight();
			var viewportTop = $(window).scrollTop();
			var viewportBottom = viewportTop + $(window).height();
			
			if (elementBottom > viewportTop && elementTop < viewportBottom) {
				$(this).addClass('visible');
			}
		});
	}
	
	// Add animation class to sections
	$('#milieux, #fin, #formulair').addClass('animate-on-scroll');
	
	$(window).on('scroll', function() {
		animateOnScroll();
		
		// Navbar background change on scroll
		if ($(window).scrollTop() > 50) {
			$('.navbar').css({
				'background': 'rgba(255, 255, 255, 0.2)',
				'box-shadow': '0 10px 40px rgba(0, 0, 0, 0.2)'
			});
		} else {
			$('.navbar').css({
				'background': 'rgba(255, 255, 255, 0.1)',
				'box-shadow': '0 8px 32px rgba(0, 0, 0, 0.1)'
			});
		}
		
		// Show/hide scroll to top button
		if ($(window).scrollTop() > 300) {
			$('#gototop').fadeIn(300);
		} else {
			$('#gototop').fadeOut(300);
		}
	});
	
	// Initial animation check
	animateOnScroll();
	
	// ========================================
	// PROGRESS BAR ANIMATIONS
	// ========================================
	
	function animateProgressBars() {
		$('.progress-bar').each(function() {
			var $this = $(this);
			var width = $this.css('width');
			$this.css('width', '0');
			
			setTimeout(function() {
				$this.animate({
					width: width
				}, 2000, 'easeOutCubic');
			}, 300);
		});
	}
	
	// Trigger progress bar animation when section is visible
	var progressAnimated = false;
	$(window).on('scroll', function() {
		if (!progressAnimated) {
			var finSection = $('#fin').offset().top;
			var scrollPos = $(window).scrollTop() + $(window).height();
			
			if (scrollPos > finSection) {
				animateProgressBars();
				progressAnimated = true;
			}
		}
	});
	
	// ========================================
	// SMOOTH SCROLLING FOR ANCHOR LINKS
	// ========================================
	
	$('a[href^="#"]').on('click', function(e) {
		var target = $(this.hash);
		if (target.length) {
			e.preventDefault();
			$('html, body').animate({
				scrollTop: target.offset().top - 80
			}, 1000, 'easeInOutCubic');
		}
	});
	
	// ========================================
	// CAROUSEL ENHANCEMENTS
	// ========================================
	
	$('#myCarousel').carousel({
		interval: 4000,
		pause: 'hover'
	});
	
	// Add hover effect to carousel items
	$('.carousel-inner a').hover(
		function() {
			$(this).find('img').css({
				'transform': 'scale(1.05)',
				'box-shadow': '0 30px 60px rgba(0, 0, 0, 0.4)'
			});
		},
		function() {
			$(this).find('img').css({
				'transform': 'scale(1)',
				'box-shadow': '0 20px 50px rgba(0, 0, 0, 0.2)'
			});
		}
	);
	
	// ========================================
	// FORM VALIDATION AND ENHANCEMENTS
	// ========================================
	
	if (typeof $.fn.bootstrapValidator !== 'undefined') {
		$('#contact_form').bootstrapValidator({
			feedbackIcons: {
				valid: 'glyphicon glyphicon-ok',
				invalid: 'glyphicon glyphicon-remove',
				validating: 'glyphicon glyphicon-refresh'
			},
			fields: {
				first_name: {
					validators: {
						stringLength: {
							min: 2,
						},
						notEmpty: {
							message: 'Veuillez entrer votre prénom'
						}
					}
				},
				last_name: {
					validators: {
						stringLength: {
							min: 2,
						},
						notEmpty: {
							message: 'Veuillez entrer votre nom'
						}
					}
				},
				email: {
					validators: {
						notEmpty: {
							message: 'Veuillez entrer votre adresse email'
						},
						emailAddress: {
							message: 'Veuillez entrer une adresse email valide'
						}
					}
				},
				phone: {
					validators: {
						notEmpty: {
							message: 'Veuillez entrer votre numéro de téléphone'
						},
						regexp: {
							regexp: /^[0-9\s\-\+\(\)]+$/,
							message: 'Veuillez entrer un numéro de téléphone valide'
						}
					}
				},
				address: {
					validators: {
						stringLength: {
							min: 8,
						},
						notEmpty: {
							message: 'Veuillez entrer votre adresse'
						}
					}
				},
				city: {
					validators: {
						stringLength: {
							min: 2,
						},
						notEmpty: {
							message: 'Veuillez entrer votre ville'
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
				zip: {
					validators: {
						notEmpty: {
							message: 'Veuillez entrer votre code postal'
						},
						regexp: {
							regexp: /^[0-9]{5}$/,
							message: 'Veuillez entrer un code postal valide (5 chiffres)'
						}
					}
				},
				comment: {
					validators: {
						stringLength: {
							min: 10,
							max: 500,
							message: 'Veuillez entrer entre 10 et 500 caractères'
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
			
			// Show success message with animation
			$('#success_message').slideDown({ opacity: "show" }, "slow");
			
			// Reset form
			$('#contact_form').data('bootstrapValidator').resetForm();
			
			// Hide success message after 5 seconds
			setTimeout(function() {
				$('#success_message').slideUp("slow");
			}, 5000);
			
			var $form = $(e.target);
			var bv = $form.data('bootstrapValidator');
			
			// Here you can add AJAX submission if needed
			// $.post($form.attr('action'), $form.serialize(), function(result) {
			//     console.log(result);
			// }, 'json');
		});
	}
	
	// ========================================
	// DROPDOWN CUSTOMIZATIONS
	// ========================================
	
	$('#changeSize').click(function(e) {
		e.preventDefault();
		$('body').css('font-size', '1.2em');
		alert('✅ Taille de police augmentée !');
		return false;
	});
	
	$('#changeSize1').click(function(e) {
		e.preventDefault();
		var currentBg = $('body').css('background-image');
		if (currentBg.includes('images.jpeg')) {
			$('body').css('background', 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)');
			alert('✅ Background restauré !');
		} else {
			$('body').css('background-image', 'url(img/images.jpeg)');
			$('body').css('background-size', 'cover');
			alert('✅ Background changé !');
		}
		return false;
	});
	
	// ========================================
	// TYPING EFFECT FOR HERO TEXT
	// ========================================
	
	function typeWriter(element, text, speed) {
		var i = 0;
		var originalText = text;
		element.text('');
		
		function type() {
			if (i < originalText.length) {
				element.text(element.text() + originalText.charAt(i));
				i++;
				setTimeout(type, speed);
			}
		}
		
		type();
	}
	
	// Apply typing effect to presentation text
	setTimeout(function() {
		var presentationText = $('#presentation').text();
		typeWriter($('#presentation'), presentationText, 30);
	}, 500);
	
	// ========================================
	// PARALLAX EFFECT ON SCROLL
	// ========================================
	
	$(window).on('scroll', function() {
		var scrolled = $(window).scrollTop();
		$('#home').css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
	});
	
	// ========================================
	// IMAGE LAZY LOADING EFFECT
	// ========================================
	
	$('img').on('load', function() {
		$(this).css({
			'opacity': '0',
			'transform': 'scale(0.9)'
		}).animate({
			'opacity': '1'
		}, 600).css('transform', 'scale(1)');
	});
	
	// ========================================
	// INTERACTIVE HOVER EFFECTS
	// ========================================
	
	$('.nav li a').hover(
		function() {
			$(this).css('transform', 'translateY(-3px)');
		},
		function() {
			$(this).css('transform', 'translateY(0)');
		}
	);
	
	// ========================================
	// PARTICLE EFFECT ON MOUSE MOVE
	// ========================================
	
	var particles = [];
	var particleCount = 0;
	var maxParticles = 50;
	
	$(document).on('mousemove', function(e) {
		if (particleCount < maxParticles && Math.random() > 0.95) {
			createParticle(e.pageX, e.pageY);
		}
	});
	
	function createParticle(x, y) {
		var particle = $('<div>').css({
			position: 'absolute',
			width: '5px',
			height: '5px',
			borderRadius: '50%',
			background: 'rgba(255, 255, 255, 0.6)',
			left: x + 'px',
			top: y + 'px',
			pointerEvents: 'none',
			zIndex: 9999
		});
		
		$('body').append(particle);
		particleCount++;
		
		particle.animate({
			opacity: 0,
			top: (y - 50) + 'px'
		}, 1000, function() {
			$(this).remove();
			particleCount--;
		});
	}
	
	// ========================================
	// KEYBOARD SHORTCUTS
	// ========================================
	
	$(document).on('keydown', function(e) {
		// Press 'T' to scroll to top
		if (e.key === 't' || e.key === 'T') {
			$('html, body').animate({ scrollTop: 0 }, 1000);
		}
		// Press 'C' to scroll to contact
		if (e.key === 'c' || e.key === 'C') {
			$('html, body').animate({ scrollTop: $('#formulair').offset().top - 80 }, 1000);
		}
		// Press 'P' to scroll to portfolio
		if (e.key === 'p' || e.key === 'P') {
			$('html, body').animate({ scrollTop: $('#milieux').offset().top - 80 }, 1000);
		}
	});
	
	// ========================================
	// CONSOLE WELCOME MESSAGE
	// ========================================
	
	console.log('%c🎨 Portfolio Magnifique!', 'color: #667eea; font-size: 24px; font-weight: bold;');
	console.log('%c✨ Développé avec passion par Thomas Dachicourt', 'color: #764ba2; font-size: 14px;');
	console.log('%c💡 Shortcuts: T=Top, C=Contact, P=Portfolio', 'color: #f093fb; font-size: 12px;');
	
	// ========================================
	// PERFORMANCE MONITORING
	// ========================================
	
	$(window).on('load', function() {
		var loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
		console.log('⚡ Page loaded in ' + loadTime + 'ms');
	});
	
	// ========================================
	// EASTER EGG - KONAMI CODE
	// ========================================
	
	var konamiCode = [];
	var konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
	
	$(document).on('keydown', function(e) {
		konamiCode.push(e.key);
		if (konamiCode.length > konamiPattern.length) {
			konamiCode.shift();
		}
		
		if (JSON.stringify(konamiCode) === JSON.stringify(konamiPattern)) {
			activateEasterEgg();
			konamiCode = [];
		}
	});
	
	function activateEasterEgg() {
		$('body').css({
			'animation': 'rainbow 2s infinite',
			'animation-timing-function': 'linear'
		});
		
		alert('🎉 Easter Egg Activated! You found the Konami Code! 🎮');
		
		// Add rainbow animation
		var style = $('<style>@keyframes rainbow { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }</style>');
		$('head').append(style);
		
		setTimeout(function() {
			$('body').css('animation', 'none');
		}, 10000);
	}
	
	// ========================================
	// INITIALIZE ALL ENHANCEMENTS
	// ========================================
	
	console.log('✅ All JavaScript enhancements loaded successfully!');
});

// ========================================
// CUSTOM EASING FUNCTIONS
// ========================================

$.extend($.easing, {
	easeInOutCubic: function (x, t, b, c, d) {
		if ((t/=d/2) < 1) return c/2*t*t*t + b;
		return c/2*((t-=2)*t*t + 2) + b;
	},
	easeOutCubic: function (x, t, b, c, d) {
		return c*((t=t/d-1)*t*t + 1) + b;
	}
});
