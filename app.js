'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const hero = $('#home');
const stage = $('.universe');
const header = $('#header');
const menu = $('.menu');
const dialog = $('dialog');
const panel = $('#panel');
const slides = $$('.art img');
const navLinks = $$('nav a, .contact');
const sections = navLinks.map(link => $(link.hash));
const twoDigits = number => String(number).padStart(2, '0');

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(!header.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

let currentSection = -1;
function updateHeader() {
  const end = document.documentElement.scrollHeight - innerHeight;
  const progress = Math.max(0, Math.min(1, scrollY / Math.max(end, 1)));
  const index = scrollY >= end - 2 ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .3);
  header.style.setProperty('--read', progress);
  header.classList.toggle('scrolled', scrollY > 24);
  if (index === currentSection) return;
  currentSection = index;
  navLinks.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

// Шкала вращается целиком. Засечки строятся только при загрузке страницы.
function drawScale() {
  const ticks = [];
  for (let angle = 0; angle < 360; angle += 2) {
    const length = angle % 30 === 0 ? 20 : angle % 10 === 0 ? 11 : 5;
    ticks.push(`<path d="M0 -462v-${length}" transform="rotate(${angle})"/>`);
  }
  $('#ticks').innerHTML = ticks.join('');
}
drawScale();

// Детерминированное небо. Звёзды рисуются один раз на каждый размер экрана.
function drawSky() {
  const canvas = $('#stars');
  const ctx = canvas.getContext('2d');
  const width = hero.clientWidth;
  const height = hero.clientHeight;
  const scale = Math.min(devicePixelRatio, 2, 3400 / width);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);

  const mobile = getComputedStyle(hero).display === 'block';
  const radius = stage.offsetWidth * .4;
  const cx = stage.offsetLeft;
  const cy = stage.offsetTop + (mobile ? stage.offsetWidth / 2 : 0);
  const sky = $('.sky');
  sky.style.setProperty('--cx', cx + 'px');
  sky.style.setProperty('--cy', cy + 'px');
  sky.style.setProperty('--radius', radius + 'px');

  let seed = 671;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  function glow(x, y, size, color, strength) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
    gradient.addColorStop(0, `rgba(${color},${strength})`);
    gradient.addColorStop(.35, `rgba(${color},${strength * .34})`);
    gradient.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = gradient;
    ctx.fillRect(x - size, y - size, size * 2, size * 2);
  }
  const palette = ['218,224,255', '206,189,249', '177,209,255', '255,243,235'];
  function point(x, y, size, alpha) {
    const color = palette[Math.floor(random() * palette.length)];
    if (size > 1) glow(x, y, size * 5, color, alpha * .34);
    ctx.fillStyle = `rgba(${color},${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  const area = Math.min(width * height, 2700000);
  for (let i = 0; i < area / 610; i++) {
    const x = width * random();
    const y = height * random();
    const quiet = y < height * .12 || (mobile ? y < height * .47 : x < width * .45);
    point(x, y, .23 + random() ** 5 * 1.04, (.28 + random() * .65) * (quiet ? .45 : 1));
  }
  const band = x => cy + radius * .2 - (x - cx) * .54 + Math.sin(x / width * 11) * height * .035;
  for (let i = 0; i < 62; i++) {
    const x = random() * width;
    glow(x, band(x) + (random() - .5) * height * .17, Math.min(width,height) * (.04 + .14 * random()),
      i % 2 ? '120,69,206' : '93,107,208', .045);
  }
  for (let i = 0; i < area / 310; i++) {
    const x = width * random();
    const y = band(x) + (random() + random() + random() - 1.5) * height * .16;
    point(x, y, .18 + random() ** 3 * .58, .18 + random() * .55);
  }
  const anchors = mobile ?
    [[.89,.16,6],[.065,.54,5],[.17,.6,8],[.87,.49,5],[.085,.84,7],[.32,.90,5]] :
    [[.4,.235,9],[.535,.17,4],[.944,.2,6],[.28,.86,5],[.036,.371,5],[.66,.15,4],
     [.97,.73,7],[.17,.155,4],[.425,.65,4],[.69,.874,5],[.395,.805,7],[.465,.707,5],[.515,.35,5]];
  const flares = $('.flares');
  flares.replaceChildren();
  for (const [a, b, size] of anchors) {
    if (Math.hypot(width * a - cx, height * b - cy) < radius) continue;
    const star = document.createElement('i');
    star.style.left = a * 100 + '%';
    star.style.top = b * 100 + '%';
    star.style.width = size * 2 + 'px';
    star.style.animationDuration = 3 + random() * 4 + 's';
    star.style.animationDelay = -random() * 6 + 's';
    flares.append(star);
    glow(width * a + size, height * b + size, size * 2.8, '191,157,255', .44);
  }
}
const skySize = new ResizeObserver(drawSky);
skySize.observe(hero);
skySize.observe(stage);

let slideIndex = 0;
let frame = 0;
let needsLayout = true;
let heroHeight = 0;
const cursor = { x: 0, y: 0, targetX: 0, targetY: 0 };

function scheduleFrame() {
  if (!frame) frame = requestAnimationFrame(paint);
}
function refreshLayout() {
  needsLayout = true;
  scheduleFrame();
}
function paint() {
  frame = 0;
  if (needsLayout) {
    heroHeight = hero.offsetHeight;
    updateHeader();
    needsLayout = false;
  }
  const visible = scrollY < heroHeight;
  hero.classList.toggle('paused', !visible);
  if (!visible) return;

  const dx = cursor.targetX - cursor.x;
  const dy = cursor.targetY - cursor.y;
  cursor.x += dx * .09;
  cursor.y += dy * .09;
  const factor = reduceMotion.matches ? 0 : 1;
  const x = cursor.x * factor;
  const y = cursor.y * factor;
  const scroll = Math.max(0, scrollY) * factor;
  const depth = [1, .84, 1.13][slideIndex];
  function layer(name, horizontal, vertical) {
    hero.style.setProperty('--' + name + '-x', horizontal.toFixed(2) + 'px');
    hero.style.setProperty('--' + name + '-y', vertical.toFixed(2) + 'px');
  }
  layer('far', x * 3, y * 3 + scroll * .38);
  layer('near', x * 9, y * 8 + scroll * .23);
  layer('chart', -x * 7, -y * 7 + scroll * .27);
  layer('planet', x * 16 * depth, y * 13 * depth + scroll * .14 * depth);
  hero.style.setProperty('--angle', (scroll * .026 + x * 1.2) + 'deg');
  if (Math.abs(dx) + Math.abs(dy) > .002) scheduleFrame();
}
hero.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
  cursor.targetX = 2 * event.clientX / innerWidth - 1;
  cursor.targetY = 2 * event.clientY / innerHeight - 1;
  scheduleFrame();
});
hero.addEventListener('pointerleave', () => {
  cursor.targetX = cursor.targetY = 0;
  scheduleFrame();
});
addEventListener('scroll', refreshLayout, { passive: true });
addEventListener('resize', refreshLayout);
new ResizeObserver(refreshLayout).observe(document.body);
reduceMotion.addEventListener('change', refreshLayout);
refreshLayout();

// Общие элементы просмотра. Нативный dialog управляет фокусом и закрытием по Escape.
function icon(id, className = '') {
  return `<svg aria-hidden="true" class="${className}"><use href="#${id}"/></svg>`;
}
function external(url, title) {
  return `<a href="${url}" target="_blank" rel="noopener">${title} ↗</a>`;
}
function show(title, label, content, mode = '') {
  panel.className = mode;
  panel.innerHTML = `
    <div class="micro">${label}</div>
    <h3 id="modalTitle">${title}</h3>
    ${content}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
$('.close').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

function changeObject(direction) {
  slideIndex = (slideIndex + direction + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('live', i === slideIndex));
  const title = slides[slideIndex].alt;
  $('#hotspot span').textContent = title;
  $('#objectName').textContent = title;
  $('#current').textContent = twoDigits(slideIndex + 1);
  $('.progress').style.setProperty('--step', slideIndex * 100 + '%');
  scheduleFrame();
}
$('.hero .next').onclick = () => changeObject(1);
$('.hero .prev').onclick = () => changeObject(-1);
$('#hotspot').onclick = () => {
  const slide = slides[slideIndex];
  show(slide.alt, 'Астрономия / ' + twoDigits(slideIndex + 1),
    `<p>${facts[slideIndex]}</p>
    <div class="night"><img class="spacepic" src="${slide.getAttribute('src')}" alt=""></div>`);
};

function enablePaging(element, navigate) {
  let start;
  element.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') navigate(1);
    if (event.key === 'ArrowLeft') navigate(-1);
  });
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = start.clientX - end.clientX;
    const dy = start.clientY - end.clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(Math.sign(dx));
    start = null;
  });
}
enablePaging(hero, changeObject);

// Портрет и счётчики запускаются однократно при появлении в окне.
const portrait = $('.portrait');
const stats = $('.stats');
const counters = $$('[data-total]');
let counterFrame;
function finishCounting() {
  cancelAnimationFrame(counterFrame);
  counters.forEach(counter => { counter.textContent = counter.dataset.total; });
}
function countYears() {
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, Math.max(0, (now - start) / 1350));
    const progress = 1 - (1 - t) ** 3;
    counters.forEach(counter => {
      counter.textContent = Math.round(progress * Number(counter.dataset.total));
    });
    if (t < 1) counterFrame = requestAnimationFrame(tick);
  }
  counterFrame = requestAnimationFrame(tick);
}
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  portrait.classList.add('waiting');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (entry.target === portrait) {
        portrait.classList.replace('waiting', 'revealed');
      } else if (!reduceMotion.matches) {
        countYears();
      }
    }
  }, { threshold: .12 });
  observer.observe(portrait);
  observer.observe(stats);
  reduceMotion.addEventListener('change', () => {
    if (!reduceMotion.matches) return;
    finishCounting();
    portrait.classList.remove('waiting');
    observer.disconnect();
  });
}
$('#moreBio').onclick = () => show('Профессиональный путь', 'Обо мне', `
 <p>Я работала в школе № 1, Ростовском торгово-экономическом колледже и Ростовском-на-Дону строительном колледже. Для электронного курса естествознания по заказу Института экономики и внешнеэкономических связей Южного федерального университета разработала раздел «Физика».</p>
 <h4>Обмен опытом</h4>
 <p>Делилась с коллегами опытом работы с комплексом «Живая физика», проводила семинар по цифровой лаборатории SensorLab. Выступала с докладами о межпредметных связях, исследовательских работах студентов и безопасности в интернете.</p>
 <h4>Повышение квалификации</h4>
 <ul>
  <li>2024 · Цифровые инструменты в образовании, 72 часа. Цикл занятий «Разговоры о важном» в СПО, 18 часов.</li>
  <li>2023 · Воспитательная работа в системе СПО, ВДЦ «Смена», 88 часов. Первая доврачебная помощь детям и взрослым, 18 часов.</li>
  <li>2022 · Современные образовательные технологии в СПО, 72 часа. «Воспитание в диалоге настоящего и будущего», МДЦ «Артек», 24 часа.</li>
  <li>2021 · Цифровые ресурсы, онлайн-сервисы и платформы для дистанционного обучения, 36 часов.</li>
  <li>2019 · Преподавание физики и информатики по ФГОС, два курса по 108 часов. Безопасное использование сайтов в учебном процессе, 24 часа.</li>
 </ul>
 <h4>За пределами занятий</h4>
 <p>Я увлекаюсь музыкой. Из книг, повлиявших на меня, особенно хочу порекомендовать коллегам «Лекции по общей психологии» А. Н. Леонтьева.</p>
 <h4>Фотоальбомы на nsportal.ru</h4>
 ${albums.map(({title,url}) => external(url, title)).join('')}
`);

// Карточки книг и наград.
function collectible(title, badge, image, kind) {
  return `
    <button class="collectible ${kind}" aria-haspopup="dialog">
      <span class="display-case">
        <span class="badge">${badge}</span>
        ${image}
      </span>
      <span class="caption">${title}${icon('arrow','diagonal')}</span>
    </button>`;
}

$('.library').innerHTML = books.map(book => {
  const cover = `
    <span class="cover" style="--zoom:${book.zoom}; --left:${book.x}; --top:${book.y}">
      <img loading="lazy" src="assets/${book.id}.webp" alt="">
    </span>`;
  return collectible(book.title, book.kind, cover, 'book');
}).join('');

$$('.book').forEach((button, index) => {
  button.onclick = () => {
    const book = books[index];
    show(book.title, book.kind + ' / КноРус', `
      <p>${book.description}</p>
      <img src="assets/${book.id}.webp" alt="Обложка издания «${book.title}»">
      ${external('https://book.ru/', 'Электронная библиотека BOOK.RU')}`);
  };
});

$('#timeline').innerHTML = awards.map(award => `
  <details>
    <summary><small>${award.years}</small>${award.title}${icon('plus')}</summary>
    <p>${award.description}</p>
  </details>`).join('');

const featured = [80, 83, 74, 87];
$('.honours').innerHTML = featured.map(id => {
  const doc = docs.find(item => item.id === id);
  const image = `<img loading="lazy" src="assets/${id}.webp" alt="">`;
  return collectible(doc.title, id === 80 ? 'Награда' : 'Диплом', image, 'award');
}).join('');

let docIndex = 0;
function displayAward(index) {
  docIndex = (index + docs.length) % docs.length;
  const doc = docs[docIndex];
  const zoom = $('.zoom');
  zoom.classList.remove('large');
  zoom.setAttribute('aria-pressed', 'false');
  zoom.scrollTo(0, 0);
  $('#modalTitle').textContent = doc.title;
  const image = $('.zoom img');
  image.src = 'assets/' + doc.id + '.webp';
  image.alt = doc.title;
  $('.gallery .controls span').textContent = twoDigits(docIndex + 1) + ' / ' + docs.length;
}
function gallery(index) {
  show(docs[index].title, 'Дипломы и награды', `
    <button class="zoom" aria-label="Увеличить изображение" aria-pressed="false"><img alt=""></button>
    <div class="controls">
      <button class="round prev" aria-label="Предыдущая награда">${icon('arrow')}</button>
      <span aria-live="polite"></span>
      <button class="round next" aria-label="Следующая награда">${icon('arrow')}</button>
    </div>`, 'gallery');
  displayAward(index);
  $('.gallery .prev').onclick = () => displayAward(docIndex - 1);
  $('.gallery .next').onclick = () => displayAward(docIndex + 1);
  const zoom = $('.zoom');
  zoom.onclick = () => {
    const large = zoom.classList.toggle('large');
    zoom.setAttribute('aria-pressed', String(large));
    zoom.scrollLeft = large ? (zoom.scrollWidth - zoom.clientWidth) / 2 : 0;
    zoom.scrollTop = 0;
  };
}
enablePaging(dialog, direction => {
  if (panel.classList.contains('gallery') && !$('.zoom.large')) displayAward(docIndex + direction);
});
$('#awardCount').textContent = '(' + docs.length + ')';
$('#diplomas').onclick = () => gallery(0);
$$('.award').forEach((button, i) => {
  button.onclick = () => gallery(docs.findIndex(doc => doc.id === featured[i]));
});

for (const card of $$('.collectible')) {
  const image = card.querySelector('.display-case');
  let tiltFrame;
  const reset = () => {
    cancelAnimationFrame(tiltFrame);
    image.style.removeProperty('--tilt-x');
    image.style.removeProperty('--tilt-y');
  };
  card.addEventListener('pointermove', event => {
    if (reduceMotion.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
    cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      image.style.setProperty('--tilt-x', -y * 10 + 'deg');
      image.style.setProperty('--tilt-y', x * 12 + 'deg');
    });
  });
  card.addEventListener('pointerleave', reset);
  reduceMotion.addEventListener('change', reset);
}

// Одни и те же элементы ссылок сохраняются при фильтрации и смене порядка.
const search = $('.search input');
const results = $('#results');
const batch = 6;
let category = -1;
let limit = batch;
const normalize = text => text.toLowerCase().replaceAll('ё', 'е');
const entries = materials.map(item => {
  const link = document.createElement('a');
  const subject = categories[item.category];
  link.className = 'result';
  link.href = item.url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.innerHTML = `<span class="micro">${subject}</span>${icon('arrow','diagonal')}<strong>${item.title}</strong>`;
  return { link, category: item.category, keywords: normalize(subject + ' ' + item.title) };
});
$('.filters').innerHTML = ['Все', ...categories].map(name => `<button>${name}</button>`).join('');
const filters = $$('.filters button');

function renderMaterials(animate = true) {
  const words = normalize(search.value.trim()).split(/\s+/);
  const matches = entries.filter(entry =>
    (category === -1 || category === entry.category) &&
    words.every(word => entry.keywords.includes(word))
  );
  const visible = matches.slice(0, limit);
  const previous = new Map();
  const motion = animate && !reduceMotion.matches && 'animate' in Element.prototype;
  if (motion) {
    for (const card of results.children) previous.set(card, card.getBoundingClientRect());
  }
  filters.forEach((button, i) => button.setAttribute('aria-pressed', String(category === i - 1)));
  $('#count').textContent = matches.length + ' из ' + entries.length;
  $('#more').hidden = limit >= matches.length;
  results.replaceChildren(...visible.map(item => item.link));
  if (!matches.length) {
    results.innerHTML = '<p>По этому запросу ничего не найдено. Измените запрос или выберите другую тему.</p>';
  }
  if (!motion) return;
  const positions = visible.map(({link}) => link.getBoundingClientRect());
  visible.forEach(({link}, i) => {
    link.getAnimations().forEach(animation => animation.cancel());
    const from = previous.get(link);
    const to = positions[i];
    const x = from ? from.left - to.left : 0;
    const y = from ? from.top - to.top : 15;
    if (from && x === 0 && y === 0) return;
    link.animate([
      { opacity: from ? .7 : 0, transform: `translate3d(${x}px,${y}px,0)` },
      { opacity: 1, transform: 'translate3d(0,0,0)' }
    ], { duration: 390, delay: Math.min(i, 5) * 28, easing: 'cubic-bezier(.15,.7,.25,1)', fill: 'backwards' });
  });
}
filters.forEach((button, index) => {
  button.onclick = () => {
    category = index - 1;
    limit = batch;
    renderMaterials();
  };
});
search.oninput = () => {
  limit = batch;
  renderMaterials();
};
$('#more').onclick = () => {
  const firstNew = limit;
  limit += batch;
  renderMaterials();
  results.children[firstNew]?.focus({ preventScroll: true });
};
reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) results.getAnimations({subtree:true}).forEach(animation => animation.cancel());
});
renderMaterials(false);
