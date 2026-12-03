document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('#mobile-menu a');

  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Фильтрация направлений
  const filterButtons = document.querySelectorAll('.filter-btn');
  const styleCards = document.querySelectorAll('.style-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      styleCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // Подстановка направления, тарифа или филиала в форму
  const bookingSection = document.getElementById('booking');
  const branchSelect = document.getElementById('client-branch');
  const styleSelect = document.getElementById('client-style');
  const nameInput = document.getElementById('client-name');

  const scrollToBooking = () => {
    if (!bookingSection) return;
    bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      nameInput?.focus({ preventScroll: true });
    }, 350);
  };

  document.querySelectorAll('[data-select-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (styleSelect) {
        styleSelect.value = btn.dataset.selectStyle;
      }
      scrollToBooking();
    });
  });

  document.querySelectorAll('[data-select-plan]').forEach((link) => {
    link.addEventListener('click', () => {
      if (styleSelect) {
        styleSelect.value = link.dataset.selectPlan;
      }
    });
  });

  document.querySelectorAll('[data-select-branch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (branchSelect) {
        branchSelect.value = btn.dataset.selectBranch;
      }
      scrollToBooking();
    });
  });

  // Отправка формы записи
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSummary = document.getElementById('booking-summary');
  const formError = document.getElementById('form-error');
  const resetButton = document.getElementById('reset-booking');
  const successWaLink = document.getElementById('success-wa-link');

  if (bookingForm && bookingSuccess && bookingSummary && formError) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = bookingForm.name.value.trim();
      const phone = bookingForm.phone.value.trim();
      const branch = bookingForm.branch.value;
      const style = bookingForm.style.value;

      if (!name) {
        formError.textContent = 'Укажите ваше имя, чтобы администратор знал, как к вам обратиться.';
        formError.hidden = false;
        bookingForm.name.focus();
        return;
      }

      if (phone.length < 5) {
        formError.textContent = 'Укажите номер телефона или ник в Telegram для связи.';
        formError.hidden = false;
        bookingForm.phone.focus();
        return;
      }

      formError.hidden = true;
      bookingSummary.textContent = `${name}, мы сохранили заявку: ${branch}, направление «${style}». Контакт для связи: ${phone}.`;

      if (successWaLink) {
        const text = encodeURIComponent(
          `Здравствуйте! Меня зовут ${name}, хочу записаться в UDC (${branch}), направление: ${style}. Мой контакт: ${phone}`
        );
        successWaLink.href = `https://wa.me/79939957048?text=${text}`;
      }

      bookingForm.hidden = true;
      bookingSuccess.hidden = false;
    });

    resetButton?.addEventListener('click', () => {
      bookingForm.reset();
      formError.hidden = true;
      bookingSuccess.hidden = true;
      bookingForm.hidden = false;
      nameInput?.focus();
    });
  }
});
