$(document).ready(function() {
    // Form validation with Bootstrap Validator
    if ($('#contact_form').length && typeof $.fn.bootstrapValidator !== 'undefined') {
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
                            message: 'Veuillez saisir votre prénom'
                        }
                    }
                },
                last_name: {
                    validators: {
                        stringLength: {
                            min: 2,
                        },
                        notEmpty: {
                            message: 'Veuillez saisir votre nom'
                        }
                    }
                },
                email: {
                    validators: {
                        notEmpty: {
                            message: 'Veuillez saisir votre adresse e-mail'
                        },
                        emailAddress: {
                            message: 'Veuillez saisir une adresse e-mail valide'
                        }
                    }
                },
                phone: {
                    validators: {
                        notEmpty: {
                            message: 'Veuillez saisir votre numéro de téléphone'
                        },
                        regexp: {
                            regexp: /^[0-9\s\-\+\(\)]+$/,
                            message: 'Veuillez saisir un numéro de téléphone valide'
                        }
                    }
                },
                address: {
                    validators: {
                        stringLength: {
                            min: 5,
                        },
                        notEmpty: {
                            message: 'Veuillez saisir votre adresse'
                        }
                    }
                },
                city: {
                    validators: {
                        stringLength: {
                            min: 2,
                        },
                        notEmpty: {
                            message: 'Veuillez saisir votre ville'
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
                            message: 'Veuillez saisir votre code postal'
                        },
                        regexp: {
                            regexp: /^[0-9]{5}$/,
                            message: 'Veuillez saisir un code postal valide (5 chiffres)'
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
            $('#success_message').slideDown({ opacity: "show" }, "slow");
            $('#contact_form').data('bootstrapValidator').resetForm();

            // Prevent form submission
            e.preventDefault();

            // Get the form instance
            var $form = $(e.target);

            // Scroll to success message
            $('html, body').animate({
                scrollTop: $('#success_message').offset().top - 100
            }, 500);

            // Hide success message after 5 seconds
            setTimeout(function() {
                $('#success_message').slideUp();
            }, 5000);
        });
    }

    // Change font size functionality
    $('#changeSize').click(function(e) {
        e.preventDefault();
        var body = $('body');
        var currentSize = parseFloat(body.css('font-size'));
        
        if (currentSize < 20) {
            body.css('font-size', '1.5em');
            $(this).text('Taille normale');
        } else {
            body.css('font-size', '1em');
            $(this).text('Changer la taille');
        }
        return false;
    });

    // Change background functionality
    $('#changeSize1').click(function(e) {
        e.preventDefault();
        var body = $('body');
        var currentBg = body.css('background-image');
        
        if (currentBg.includes('1.jpeg') || currentBg === 'none') {
            body.css({
                'background-image': 'url(img/images.jpeg)',
                'background-size': 'cover',
                'background-attachment': 'fixed'
            });
            $(this).text('Background original');
        } else {
            body.css({
                'background-image': 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                'background-size': 'cover',
                'background-attachment': 'fixed'
            });
            $(this).text('Changer le background');
        }
        return false;
    });
});






// function top1() {
//     $('html,body').animate({ scrollTop: 0 }, 'slow');
// }
  
  
  
    