window.MATRASOV_PROJECTS = [
  {
    "id": "snowzan",
    "name": "Snowzan",
    "route": "snowzan",
    "url": "https://snowzan.com",
    "color": "#8e7bff",
    "en": {
      "market": "Phoenix, Arizona · USA",
      "type": "Mobile auto detailing",
      "summary": "A mobile detailing brand with a clear service offer and an instant price estimator.",
      "production": "Original live website · English"
    },
    "ru": {
      "market": "Финикс, Аризона · США",
      "type": "Мобильный детейлинг",
      "summary": "Бренд мобильного детейлинга: понятные услуги и калькулятор стоимости прямо на сайте.",
      "production": "Оригинальный сайт · английский"
    }
  },
  {
    "id": "shinemate",
    "name": "ShineMate Russia",
    "route": "shinemate",
    "url": "https://shinemate-russia.ru",
    "color": "#df9b51",
    "en": {
      "market": "Russia",
      "type": "Official distributor · polishing equipment",
      "summary": "Professional polishing equipment, presented through a bright, product-led catalog.",
      "production": "Original live website · Russian"
    },
    "ru": {
      "market": "Россия",
      "type": "Официальный дистрибьютор · оборудование",
      "summary": "Профессиональное оборудование для полировки в светлом каталоге с акцентом на товар.",
      "production": "Оригинальный сайт · русский"
    }
  },
  {
    "id": "pt",
    "name": "Pravilnye Tekhnologii",
    "route": "pravilnye-tekhnologii",
    "url": "https://правильные-технологии.рф",
    "color": "#c5a36b",
    "en": {
      "market": "Russia",
      "type": "Multi-brand automotive detailing store",
      "summary": "Car-care chemicals, polishing equipment and accessories brought together in one clearer catalog.",
      "production": "Current live website · Russian"
    },
    "ru": {
      "name": "Правильные технологии",
      "market": "Россия",
      "type": "Мультибрендовый магазин детейлинга",
      "summary": "Профессиональная автохимия, полировальное оборудование и аксессуары в одном удобном каталоге.",
      "production": "Актуальный живой сайт · русский"
    }
  }
];

// One source for featured, selected work and case covers. Original client copy is preserved.
(function(){
 var root=new URL('./',document.currentScript.src);
 window.MATRASOV_ART={
  snowzan:{desktop:'captures/clean-snowzan-home.webp',mobile:'captures/clean-snowzan-home-mobile.webp'},
  shinemate:{desktop:'captures/clean-shinemate-home.webp',mobile:'captures/clean-shinemate-home-mobile-frame.webp'},
  pt:{desktop:'captures/clean-pt-home.webp',mobile:'captures/clean-pt-home-mobile.webp'},
  hm:{desktop:'../work/hm-polishing/cover/hm-{lang}-desktop-v3.webp',mobile:'../work/hm-polishing/cover/hm-{lang}-mobile-v3.webp'},
  grime:{desktop:'../work/grimevpn-case/showcase/grime-{lang}-desktop-violet.webp',mobile:'../work/grimevpn-case/showcase/grime-{lang}-mobile-violet.webp'}
 };
 window.MATRASOV_MEDIA=function(pic,id,lang){var a=MATRASOV_ART[id];if(id==='grime'){var name='covers/grime'+(lang==='ru'?'-ru':'');a={desktop:name+'.webp',mobile:name+'-small.webp'};}if(!a)return;pic.querySelector('source').srcset=new URL(a.mobile.replace('{lang}',lang),root).href;pic.querySelector('img').src=new URL(a.desktop.replace('{lang}',lang),root).href;};
})();
