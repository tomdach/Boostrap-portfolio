document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact_form');
  const successMessage = document.getElementById('success_message');
  const changeSizeButton = document.getElementById('changeSize');
  const backgroundButton = document.getElementById('changeSize1');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksId = navToggle?.getAttribute('data-nav-target');
  const navLinks = navLinksId ? document.getElementById(navLinksId) : null;
  const footerYear = document.getElementById('year');

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  const highlightField = (input, message = '') => {
    const field = input.closest('.form-field');
    if (!field) return;
    const messageNode = field.querySelector('.field-message');

    if (message) {
      field.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (messageNode) {
        messageNode.textContent = message;
      }
    } else {
      field.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      if (messageNode) {
        messageNode.textContent = '';
      }
    }
  };

  const validators = [
    {
      name: 'first_name',
      required: true,
      min: 2,
      message: 'Veuillez renseigner votre prénom (2 caractères min).'
    },
    {
      name: 'last_name',
      required: true,
      min: 2,
      message: 'Veuillez renseigner votre nom (2 caractères min).'
    },
    {
      name: 'email',
      required: true,
      type: 'email',
      message: 'Merci d\'indiquer une adresse e-mail valide.'
    },
    {
      name: 'phone',
      pattern: /^([+]?\d[\d\s-]{7,})?$/,
      message: 'Le numéro de téléphone semble incorrect.'
    },
    {
      name: 'state',
      required: true,
      message: 'Merci de sélectionner votre région.'
    },
    {
      name: 'zip',
      pattern: /^(\d{4,6})?$/,
      message: 'Le code postal doit contenir entre 4 et 6 chiffres.'
    },
    {
      name: 'comment',
      required: true,
      min: 10,
      message: 'Décrivez votre projet en quelques phrases (10 caractères min).'
    }
  ];

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      let hasError = false;

      validators.forEach(({ name, required, min, pattern, type, message }) => {
        const input = form.elements[name];
        if (!input) return;
        const value = input.value.trim();
        let error = '';

        if (required && !value) {
          error = message;
        } else if (min && value && value.length < min) {
          error = message;
        } else if (type === 'email' && value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            error = message;
          }
        } else if (pattern && value && !pattern.test(value)) {
          error = message;
        }

        highlightField(input, error);
        if (error) {
          hasError = true;
        }
      });

      if (!hasError) {
        if (successMessage) {
          successMessage.classList.add('visible');
          const firstName = form.elements['first_name']?.value.trim() || 'à vous';
          successMessage.textContent = `Merci ${firstName} ! Votre message m'a bien été envoyé.`;
        }
        form.reset();
        setTimeout(() => successMessage?.classList.remove('visible'), 6000);
      }
    });
  }

  if (changeSizeButton) {
    let isLarge = false;
    changeSizeButton.addEventListener('click', () => {
      isLarge = !isLarge;
      const newSize = isLarge ? '18px' : '16px';
      document.documentElement.style.setProperty('--base-font-size', newSize);
      changeSizeButton.textContent = isLarge ? 'A-' : 'A+';
    });
  }

  if (backgroundButton) {
    backgroundButton.addEventListener('click', () => {
      document.body.classList.toggle('alt-background');
    });
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }
});
