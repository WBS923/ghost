/* ============================================================
   鬼刀 GHOSTBLADE · 原生 JavaScript
   - 导航（滚动变色 / 移动端菜单 / 当前章节）
   - 人物档案弹窗（焦点管理）
   - 三列瀑布流画廊 + 大图查看器（键盘 / 触摸）
   - 渐入动效（尊重 prefers-reduced-motion）
   ============================================================ */

/* ------------------------- 数据：人物档案 ------------------------- */
const CHARACTERS = {
  haqinyan: {
    no: '01',
    name: '海琴烟',
    role: '冰公主 · 羽族',
    img: 'img/char-haqinyan.jpg',
    alt: '银发女子侧影，头戴金叶冠饰，佩戴蓝色宝石吊坠',
    desc: '海琴国的公主。尚在襁褓时被国王冰川从雪地中拾回，银发蓝眼，眼角有一颗泪痣，颈间常佩一枚名为“冰蓝”的宝石项链。',
    facts: [
      ['身份', '海琴国公主，羽族后裔'],
      ['来历', '被海琴国国王冰川从冰川雪地中带回抚养'],
      ['外貌', '银发蓝眼，眼角泪痣，佩戴“冰蓝”项链'],
      ['处境', '因身世与羽族血脉被国民视为不祥，后离开故国']
    ],
    tags: ['冰公主', '羽族', '冰蓝']
  },
  fengling: {
    no: '02',
    name: '风玲',
    role: '北漠公主 · 风翡翠',
    img: 'img/char-fengling.jpg',
    alt: '黑发女子头戴金冠，怀抱幼狮，肩部配有金属兽首',
    desc: '北漠的公主，也是北漠人口中“最珍贵的风翡翠”。她提剑的时候，比起舞时更耀眼。',
    facts: [
      ['出身', '北漠前任北王洪都的独生女，自幼随父习武，武艺高强'],
      ['才情', '聪敏伶俐，能歌善舞，曾以一曲“风蝶之舞”名动天下'],
      ['声望', '自小显露领袖天赋，在北漠极得民心，百姓称她为“北漠最珍贵的风翡翠”']
    ],
    tags: ['北漠', '风蝶之舞', '巨剑', '民心']
  },
  ghostblade: {
    no: '03',
    name: '鬼刀',
    role: '同名持刀者 · 黑刃',
    img: 'img/ghostblade.jpg',
    alt: '身披暗色铠甲的身影背对镜头，背负双刃，俯瞰燃烧的城邦',
    desc: '与作品同名的持刀者。画面里他总是背对观者，双刃负于身后，脚下是仍在燃烧的城邦。关于他的来历与立场，公开资料说法不一，本页只保留可以确认的部分。',
    facts: [
      ['身份', '与作品同名的持刀者，来历尚待核实'],
      ['形象', '暗色铠甲，背负双刃，多以后背示人'],
      ['说明', '档案仍在补完，欢迎指正']
    ],
    tags: ['同名角色', '黑刃', '档案补完中']
  }
};

/* ------------------------- 数据：画廊 -------------------------
   顺序按站主意愿排列；width / height 用于预留空间，避免加载时布局跳动。
   作品名与创作年份未核实，页面统一显示“作品名待核实”。            */
const ARTWORKS = [
  { id: '07', src: 'img/07.jpg', w: 1280, h: 2252, alt: '白裙女子坐在高处，身后是天使浮雕与巨大圆窗' },
  { id: '23', src: 'img/23.jpg', w: 1280, h: 2512, alt: '黑发女子斜倚金色狮首王座，身侧有暖色反光' },
  { id: '01', src: 'img/01.jpg', w: 1280, h: 1914, alt: '黑发女子头戴金冠，怀抱幼狮，肩部为金属兽首' },
  { id: '12', src: 'img/12.jpg', w: 1280, h: 2704, alt: '长辫女子立于高窗与炉火之间，身着黑色长裙' },
  { id: '11', src: 'img/11.jpg', w: 1280, h: 2219, alt: '银发女子侧脸，头戴金叶冠饰，佩戴蓝色吊坠' },
  { id: '14', src: 'img/14.jpg', w: 1280, h: 2380, alt: '女子坐在黑色高椅上，身后陈列着黑色礼服模特' },
  { id: '34', src: 'img/34.jpg', w: 1280, h: 1942, alt: '银发女子低头坐在椅上，背部有伤痕，脚边是水晶鞋' },
  { id: '35', src: 'img/35.jpg', w: 1280, h: 1890, alt: '红发女子半身浸在黑水中，手扶黑色帽檐' },
  { id: '17', src: 'img/17.jpg', w: 1280, h: 634, alt: '银发女子坐在教堂石栏上，身旁白鹅环绕' },
  { id: '06', src: 'img/06.jpg', w: 1280, h: 728, alt: '女子侧卧在蓝色刺绣靠垫上，两只幼狮依偎在旁' }
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------- 滚动锁 ------------------------- */
let lockCount = 0;
function lockScroll() {
  lockCount += 1;
  document.body.classList.add('is-locked');
}
function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) document.body.classList.remove('is-locked');
}

/* ------------------------- 导航 ------------------------- */
const nav = $('#nav');
const navToggle = $('#navToggle');
const navMenu = $('#navMenu');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  if (open) lockScroll(); else unlockScroll();
}

navToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
$$('a', navMenu).forEach((link) => link.addEventListener('click', () => {
  if (nav.classList.contains('is-open')) setMenu(false);
}));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    navToggle.focus();
  }
});

/* 滚动后加深背景 + 顶部进度 */
const progress = document.getElementById('progress');
function onScroll() {
  nav.classList.toggle('is-solid', window.scrollY > 24);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    progress.style.width = (ratio * 100).toFixed(2) + '%';
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* 当前章节高亮 */
const navLinks = $$('a[href^="#"]', navMenu);
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const visible = new Set();
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    });
    let active = '';
    sections.forEach((sec) => {
      if (!active && visible.has(sec.id)) active = sec.id;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${active}`));
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((sec) => spy.observe(sec));
}

/* ------------------------- 渐入 ------------------------- */
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach((el) => revealer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-in'));
}

/* ------------------------- 画廊布局 ------------------------- */
const grid = $('#galleryGrid');
let gridOrder = [];
let currentCols = 0;

function columnCount() {
  if (window.innerWidth >= 1080) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function buildGallery() {
  const cols = columnCount();
  if (cols === currentCols) return;
  currentCols = cols;

  const buckets = Array.from({ length: cols }, () => ({ height: 0, items: [] }));
  ARTWORKS.forEach((art) => {
    const target = buckets.reduce((a, b) => (a.height <= b.height ? a : b));
    target.items.push(art);
    target.height += art.h / art.w;
  });

  grid.innerHTML = '';
  buckets.forEach((bucket) => {
    const col = document.createElement('div');
    col.className = 'gallery__col';
    bucket.items.forEach((art) => col.appendChild(makeTile(art)));
    grid.appendChild(col);
  });

  gridOrder = buckets.flatMap((b) => b.items);
  $$('.tile', grid).forEach((tile, i) => {
    tile.dataset.index = String(i);
    tile.setAttribute('aria-label', `放大查看第 ${i + 1} 幅画作，作品名待核实`);
  });
}

function makeTile(art) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tile';

  const img = document.createElement('img');
  img.src = art.src;
  img.width = art.w;
  img.height = art.h;
  img.alt = art.alt;
  img.loading = 'lazy';
  img.decoding = 'async';

  const veil = document.createElement('span');
  veil.className = 'tile__veil';
  veil.setAttribute('aria-hidden', 'true');

  const cap = document.createElement('span');
  cap.className = 'tile__cap';
  cap.innerHTML = '<em></em><span>作品名待核实</span><i aria-hidden="true">＋</i>';

  btn.append(img, veil, cap);
  btn.addEventListener('click', () => {
    const i = Number(btn.dataset.index);
    openLightbox(i, btn);
  });
  return btn;
}

buildGallery();
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(buildGallery, 160);
});

/* 编号按视觉顺序（逐列向下）写入 */
function paintNumbers() {
  const tiles = $$('.tile', grid);
  tiles.forEach((tile, i) => {
    const em = $('em', tile);
    if (em) em.textContent = String(i + 1).padStart(2, '0');
  });
}
paintNumbers();
new MutationObserver(paintNumbers).observe(grid, { childList: true });

/* ------------------------- 大图查看器 ------------------------- */
const lightbox = $('#lightbox');
const lbImg = $('#lbImg');
const lbCap = $('#lbCap');
const lbCount = $('#lbCount');
let lbIndex = 0;
let lbOpener = null;

function showLightbox(i) {
  const art = gridOrder[i];
  if (!art) return;
  lbIndex = i;
  lbImg.src = art.src;
  lbImg.alt = art.alt;
  lbCap.textContent = '作品名待核实';
  lbCount.textContent = `${String(i + 1).padStart(2, '0')} / ${String(gridOrder.length).padStart(2, '0')}`;
}

function openLightbox(i, opener) {
  lbOpener = opener || null;
  showLightbox(i);
  lightbox.hidden = false;
  lockScroll();
  $('#lbClose').focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  unlockScroll();
  if (lbOpener && document.contains(lbOpener)) lbOpener.focus();
}

function stepLightbox(dir) {
  const total = gridOrder.length;
  if (!total) return;
  showLightbox((lbIndex + dir + total) % total);
}

$('#lbClose').addEventListener('click', closeLightbox);
$('#lbPrev').addEventListener('click', () => stepLightbox(-1));
$('#lbNext').addEventListener('click', () => stepLightbox(1));
$('.lightbox__backdrop').addEventListener('click', closeLightbox);

lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
  if (e.key === 'Tab') {
    // 焦点只在关闭 / 上一张 / 下一张之间循环
    const focusables = [$('#lbClose'), $('#lbPrev'), $('#lbNext')];
    const idx = focusables.indexOf(document.activeElement);
    if (e.shiftKey && idx <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
    else if (!e.shiftKey && idx === focusables.length - 1) { e.preventDefault(); focusables[0].focus(); }
  }
});

/* 手机左右滑动 */
let touchStartX = 0;
let touchStartY = 0;
lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    stepLightbox(dx < 0 ? 1 : -1);
  }
}, { passive: true });

/* ------------------------- 人物档案弹窗 ------------------------- */
const modal = $('#charModal');
const modalPanel = $('.modal__panel', modal);
const modalMedia = $('#charModalMedia');
const modalImg = $('#charModalImg');
let charOpener = null;

function openCharacter(key, opener) {
  const data = CHARACTERS[key];
  if (!data) return;
  charOpener = opener || null;

  $('#charModalNo').textContent = data.no;
  $('#charModalName').textContent = data.name;
  $('#charModalRole').textContent = data.role;
  $('#charModalDesc').textContent = data.desc;

  const facts = $('#charModalFacts');
  facts.innerHTML = '';
  data.facts.forEach(([term, desc]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = term;
    dd.textContent = desc;
    row.append(dt, dd);
    facts.appendChild(row);
  });

  const tags = $('#charModalTags');
  tags.innerHTML = '';
  data.tags.forEach((tag) => {
    const li = document.createElement('li');
    li.textContent = tag;
    tags.appendChild(li);
  });

  modalPanel.classList.toggle('is-text', !data.img);
  if (data.img) {
    modalMedia.classList.remove('is-empty');
    modalImg.src = data.img;
    modalImg.alt = data.alt;
  } else {
    modalMedia.classList.add('is-empty');
    modalImg.removeAttribute('src');
    modalImg.alt = '';
  }

  modal.hidden = false;
  lockScroll();
  $('#charModalClose').focus();
}

function closeCharacter() {
  modal.hidden = true;
  unlockScroll();
  if (charOpener && document.contains(charOpener)) charOpener.focus();
}

$$('[data-char]').forEach((btn) => {
  btn.addEventListener('click', () => openCharacter(btn.dataset.char, btn));
});
$('#charModalClose').addEventListener('click', closeCharacter);
$('[data-close-modal]').addEventListener('click', closeCharacter);

modal.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.preventDefault(); closeCharacter(); return; }
  if (e.key !== 'Tab') return;
  const focusables = $$('button, a[href]', modalPanel).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
