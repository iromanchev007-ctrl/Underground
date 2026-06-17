/* ============ DATA ============ */

// Услуги (на основе фото и визитки)
const SERVICES = [
  { icon: '🎨', name: 'Покраска', desc: 'Локальная и полная покраска кузова в камере, подбор цвета по коду.', price: 'от 3 000 ₽' },
  { icon: '✨', name: 'Полировка', desc: 'Восстановительная и защитная полировка кузова, удаление царапин.', price: 'от 2 500 ₽' },
  { icon: '🔨', name: 'Рехтовка', desc: 'Устранение вмятин и восстановление формы кузовных элементов.', price: 'от 1 500 ₽' },
  { icon: '🏗️', name: 'Стапель (кузовные работы)', desc: 'Восстановление геометрии кузова после ДТП на стапеле.', price: 'от 5 000 ₽' },
  { icon: '🧲', name: 'Вытяжка', desc: 'Вытяжка повреждённых элементов и силовых деталей кузова.', price: 'от 2 000 ₽' },
  { icon: '⚙️', name: 'Сварочные работы', desc: 'Сварка кузова, порогов, арок, лонжеронов, ремонт сквозной коррозии.', price: 'от 1 000 ₽' },
  { icon: '🔧', name: 'Ремонт двигателя (ДВС)', desc: 'Диагностика и ремонт ДВС: от замены ГРМ до капитального ремонта.', price: 'от 5 000 ₽' },
  { icon: '🛞', name: 'Ремонт КПП', desc: 'Ремонт МКПП и АКПП, замена сцепления, диагностика трансмиссии.', price: 'от 4 000 ₽' },
  { icon: '🚗', name: 'Замена подвески', desc: 'Слесарный ремонт ходовой: амортизаторы, рычаги, сайлентблоки.', price: 'от 1 500 ₽' },
  { icon: '💡', name: 'Электрика и диагностика', desc: 'Компьютерная диагностика, поиск неисправностей, прошивка ЭБУ.', price: 'от 1 000 ₽' },
  { icon: '📦', name: 'Заказ запчастей', desc: 'Подбор и заказ оригинальных и аналоговых запчастей под ваше авто.', price: 'по запросу' }
];

// Марки и модели (популярные в РФ)
const CARS = {
  'Lada (ВАЗ)': ['Granta', 'Vesta', 'Largus', 'Niva', 'Priora', 'Kalina', '2107', '2110', '2114'],
  'Toyota': ['Camry', 'Corolla', 'RAV4', 'Land Cruiser', 'Avensis', 'Highlander', 'Prado'],
  'Volkswagen': ['Polo', 'Passat', 'Tiguan', 'Golf', 'Jetta', 'Touareg'],
  'Kia': ['Rio', 'Sportage', 'Ceed', 'Optima', 'Sorento', 'Cerato'],
  'Hyundai': ['Solaris', 'Creta', 'Tucson', 'Santa Fe', 'Elantra', 'Accent'],
  'Renault': ['Logan', 'Sandero', 'Duster', 'Kaptur', 'Megane', 'Arkana'],
  'Nissan': ['Almera', 'Qashqai', 'X-Trail', 'Juke', 'Teana', 'Note'],
  'Ford': ['Focus', 'Mondeo', 'Kuga', 'Fiesta', 'Transit'],
  'Skoda': ['Octavia', 'Rapid', 'Kodiaq', 'Superb', 'Fabia', 'Karoq'],
  'BMW': ['3 series', '5 series', 'X3', 'X5', '7 series', 'X1'],
  'Mercedes-Benz': ['C-class', 'E-class', 'GLC', 'GLE', 'S-class', 'A-class'],
  'Audi': ['A4', 'A6', 'Q5', 'Q7', 'A3', 'Q3'],
  'Chevrolet': ['Niva', 'Cruze', 'Aveo', 'Lacetti', 'Captiva'],
  'Mazda': ['3', '6', 'CX-5', 'CX-30', 'CX-9'],
  'Mitsubishi': ['Outlander', 'Lancer', 'ASX', 'Pajero', 'Eclipse Cross'],
  'Honda': ['Civic', 'CR-V', 'Accord', 'Pilot'],
  'Opel': ['Astra', 'Insignia', 'Corsa', 'Mokka'],
  'Geely': ['Coolray', 'Atlas', 'Tugella', 'Monjaro', 'Emgrand'],
  'Chery': ['Tiggo 4', 'Tiggo 7 Pro', 'Tiggo 8 Pro', 'Arrizo 8'],
  'Haval': ['Jolion', 'F7', 'F7x', 'Dargo', 'H9'],
  'Другая марка': []
};

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  fillServiceSelect();
  fillBrands();
  initModelLink();
  initForm();
  initPhoneMask();
  initReveal();
  initHeader();
  initBurger();
  document.getElementById('year').textContent = new Date().getFullYear();
});

/* ---- Services cards ---- */
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map(s => `
    <article class="service-card reveal">
      <div class="service-card__head">
        <div class="service-card__icon">${s.icon}</div>
        <h3>${s.name}</h3>
      </div>
      <p>${s.desc}</p>
      <div class="service-card__price"><span>Цена</span> <b>${s.price}</b></div>
    </article>
  `).join('');
}

/* ---- Service select ---- */
function fillServiceSelect() {
  const select = document.getElementById('service');
  SERVICES.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.name;
    opt.textContent = s.name;
    select.appendChild(opt);
  });
}

/* ---- Brands datalist ---- */
function fillBrands() {
  const list = document.getElementById('brandList');
  Object.keys(CARS).forEach(brand => {
    const opt = document.createElement('option');
    opt.value = brand;
    list.appendChild(opt);
  });
}

/* ---- Models depend on brand ---- */
function initModelLink() {
  const brandInput = document.getElementById('brand');
  const modelList = document.getElementById('modelList');
  brandInput.addEventListener('input', () => {
    const models = CARS[brandInput.value.trim()] || [];
    modelList.innerHTML = '';
    models.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      modelList.appendChild(opt);
    });
  });
}

/* ---- Simple phone mask ---- */
function initPhoneMask() {
  const phone = document.getElementById('phone');
  phone.addEventListener('input', () => {
    let v = phone.value.replace(/\D/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (!v.startsWith('7')) v = '7' + v;
    v = v.slice(0, 11);
    let out = '+7';
    if (v.length > 1) out += ' (' + v.slice(1, 4);
    if (v.length >= 4) out += ') ' + v.slice(4, 7);
    if (v.length >= 7) out += '-' + v.slice(7, 9);
    if (v.length >= 9) out += '-' + v.slice(9, 11);
    phone.value = out;
  });
}

/* ---- Form submit (заглушка) ---- */
function initForm() {
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const required = ['name', 'phone', 'brand'];
    let ok = true;
    required.forEach(id => {
      const field = document.getElementById(id);
      if (!field.value.trim()) { field.classList.add('invalid'); ok = false; }
      else field.classList.remove('invalid');
    });
    if (!ok) return;

    // Заглушка: данные заявки (в реальном проекте — отправка менеджеру)
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Новая заявка (заглушка):', data);

    success.hidden = false;
    form.querySelectorAll('input, select, textarea, button').forEach(el => el.disabled = true);

    setTimeout(() => {
      success.hidden = true;
      form.reset();
      form.querySelectorAll('input, select, textarea, button').forEach(el => el.disabled = false);
    }, 5000);
  });

  // снимаем подсветку ошибки при вводе
  form.querySelectorAll('input').forEach(inp =>
    inp.addEventListener('input', () => inp.classList.remove('invalid'))
  );
}

/* ---- Reveal on scroll ---- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ---- Header on scroll ---- */
function initHeader() {
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---- Burger / mobile nav ---- */
function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const close = () => { burger.classList.remove('active'); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}
