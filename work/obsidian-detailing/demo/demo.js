'use strict';

const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') === 'false';
  menu.setAttribute('aria-expanded', String(opening));
  document.getElementById('nav').classList.toggle('open', opening);
});
MLang.onChange(lang => menu.setAttribute('aria-label', lang === 'ru' ? 'Меню' : 'Menu'));
menu.setAttribute('aria-label', MLang.get() === 'ru' ? 'Меню' : 'Menu');

const serviceData = [
  {id:'car', title:['Sedan','Седан'], prices:[105,195]},
  {id:'suv', title:['SUV','Внедорожник'], prices:[135,235]},
  {id:'truck', title:['Pickup','Пикап'], prices:[155,265]},
  {id:'bike', title:['Motorcycle','Мотоцикл'], prices:[95,165]},
  {id:'plane', title:['Aircraft','Самолёт'], prices:[null]},
  {id:'ski', title:['Personal watercraft','Гидроцикл'], prices:[115,185]},
  {id:'van', title:['Fleet','Автопарк'], prices:[null]},
];
const russian = () => MLang.get() === 'ru';
const localized = (en, ru) => russian() ? ru : en;
const serviceName = service => service.title[Number(russian())];

function pickButton(text, active, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.setAttribute('aria-pressed', String(active));
  button.addEventListener('click', onClick);
  return button;
}

const types = document.getElementById('types');
if (types) {
  const options = document.getElementById('options');
  const booking = document.getElementById('booking');
  const form = document.getElementById('request-form');
  const preview = document.getElementById('request-preview');
  const review = document.getElementById('review');
  const requested = new URLSearchParams(location.search).get('vehicle');
  let vehicle = serviceData.find(item => item.id === requested) || serviceData[0];
  let selected = 0;
  let reviewedDetails = null;

  const packageName = index => vehicle.prices[index] === null
    ? localized('Custom quote', 'Индивидуальный расчёт')
    : index === 0 ? localized('Exterior refresh', 'Уход за кузовом') : localized('Full detail', 'Комплексный детейлинг');
  const price = index => vehicle.prices[index] === null
    ? localized('Price on request', 'Цена по запросу')
    : new Intl.NumberFormat(russian() ? 'ru-RU' : 'en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(vehicle.prices[index]);
  const summary = () => serviceName(vehicle) + ' · ' + packageName(selected) + ' · ' + price(selected);

  function render() {
    document.getElementById('vehicleName').textContent = serviceName(vehicle);
    document.getElementById('vehicleImg').src = 'media/studio-' + vehicle.id + '.webp';
    document.getElementById('summary').textContent = price(selected);
    document.getElementById('included').textContent = localized('Illustrative price for this demo', 'Пример цены для демонстрации');
    types.replaceChildren(...serviceData.map(item => pickButton(serviceName(item), item === vehicle, () => {
      vehicle = item;
      selected = 0;
      render();
      types.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    })));
    options.replaceChildren(...vehicle.prices.map((_, index) => {
      const button = pickButton(packageName(index) + ' · ' + price(index), index === selected, () => {
        selected = index;
        render();
        options.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      });
      button.className = 'package';
      return button;
    }));
    document.getElementById('booking-service').textContent = summary();
    if (reviewedDetails) {
      preview.textContent = [summary(), ...reviewedDetails, '', localized('Demo preview. No request was sent.', 'Демонстрация. Заявка не отправлена.')].filter(Boolean).join('\n');
    }
  }

  review.addEventListener('click', () => {
    form.reset();
    reviewedDetails = null;
    preview.hidden = true;
    form.hidden = false;
    booking.showModal();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    reviewedDetails = [...new FormData(form).values()].filter(Boolean);
    render();
    form.hidden = true;
    preview.hidden = false;
    preview.focus();
  });
  booking.addEventListener('close', () => review.focus({preventScroll:true}));
  MLang.onChange(render);
  render();
}

const filters = document.getElementById('film-filters');
if (filters) {
  const categories = [serviceData[0], serviceData[4], serviceData[5], serviceData[3], serviceData[6]];
  const filmGrid = document.getElementById('films');
  const player = document.getElementById('player');
  const video = player.querySelector('video');
  let filter = null;
  let activeFilm = null;

  function render() {
    filters.replaceChildren(...[null, ...categories].map(category => pickButton(category ? serviceName(category) : localized('All','Все'), category === filter, () => {
      filter = category;
      render();
      filters.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    })));
    filmGrid.replaceChildren(...categories.filter(item => !filter || item === filter).map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'obs-category';
      button.dataset.film = item.id;
      const poster = document.createElement('img');
      poster.src = 'media/studio-' + item.id + '.webp';
      poster.alt = '';
      const caption = document.createElement('span');
      caption.textContent = serviceName(item) + ' · ' + localized('Play sample','Смотреть пример');
      button.append(poster, caption);
      button.addEventListener('click', () => {
        activeFilm = item;
        document.getElementById('film-title').textContent = serviceName(item);
        video.poster = poster.src;
        video.src = 'media/reel-' + item.id + '.mp4';
        player.showModal();
        video.play().catch(() => {});
      });
      return button;
    }));
    if (activeFilm) document.getElementById('film-title').textContent = serviceName(activeFilm);
  }

  player.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    filmGrid.querySelector('[data-film="' + activeFilm.id + '"]')?.focus({preventScroll:true});
    activeFilm = null;
  });
  MLang.onChange(render);
  render();
}
