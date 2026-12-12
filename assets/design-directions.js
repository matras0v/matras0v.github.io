(function () {
  'use strict';
  const directions = document.getElementById('directions');
  const contact = document.getElementById('contact');
  if (!directions || !contact) return;

  const note = contact.querySelector('.direction-context');
  const selected = note.querySelector('[data-direction-selected]');
  const whatsapp = contact.querySelector('a[href^="https://wa.me/"]');
  const email = contact.querySelector('a[href^="mailto:"]');
  const originalWhatsApp = whatsapp.href;
  const originalEmail = email.href;
  let direction = '';

  function updateContact() {
    note.hidden = !direction;
    selected.textContent = direction;
    if (!direction) {
      whatsapp.href = originalWhatsApp;
      email.href = originalEmail;
      return;
    }
    const russian = MLang.get() === 'ru';
    const subject = russian ? 'Сайт в направлении ' + direction : 'Website direction: ' + direction;
    const message = russian
      ? 'Привет, Вадим! Хочу обсудить сайт для своего бизнеса. Мне понравилось направление: ' + direction + '.'
      : 'Hi Vadim! I’d like to discuss a website for my business. I like this design direction: ' + direction + '.';
    const draft = new URL(originalWhatsApp);
    draft.searchParams.set('text', message);
    whatsapp.href = draft.href;
    email.href = originalEmail.split('?')[0] + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  }

  directions.querySelectorAll('[data-direction]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      direction = link.dataset.direction;
      updateContact();
    });
  });
  note.querySelector('button').addEventListener('click', () => {
    direction = '';
    updateContact();
    whatsapp.focus({preventScroll:true});
  });
  MLang.onChange(updateContact);

  const demo = directions.querySelector('.direction-demo');
  demo.querySelectorAll('button[data-package]').forEach(button => {
    button.addEventListener('click', () => {
      demo.querySelectorAll('button[data-package]').forEach(option => {
        option.setAttribute('aria-pressed', String(option === button));
      });
      demo.querySelectorAll('[data-package-result]').forEach(result => {
        result.hidden = result.dataset.packageResult !== button.dataset.package;
      });
    });
  });
})();
