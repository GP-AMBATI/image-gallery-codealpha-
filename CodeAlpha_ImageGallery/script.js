/* ===========================================
   Lumina — Image Gallery
   CodeAlpha Frontend Development | Task 1
   Handles: filtering, lightbox, keyboard nav
=========================================== */

const items = Array.from(document.querySelectorAll('.gallery-item'));
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbSub = document.getElementById('lbSub');
const lbCounter = document.getElementById('lbCounter');
const countDisplay = document.getElementById('countDisplay');

let visibleItems = [...items];
let current = 0;

/* ---------- Filtering ---------- */
function buildVisible() {
  visibleItems = items.filter((el) => !el.classList.contains('hidden'));
  visibleItems.forEach((el, i) => {
    el.onclick = () => openLightbox(i);
  });
}

function filterGallery(cat, btn) {
  filterButtons.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  items.forEach((item) => {
    const match = cat === 'all' || item.dataset.cat === cat;
    item.classList.toggle('hidden', !match);
  });

  buildVisible();
  countDisplay.textContent = visibleItems.length;
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => filterGallery(btn.dataset.cat, btn));
});

/* ---------- Lightbox ---------- */
function openLightbox(idx) {
  current = idx;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const el = visibleItems[current];
  const img = el.querySelector('img');

  lbImg.style.opacity = 0;
  setTimeout(() => {
    lbImg.src = img.src.replace('w=600', 'w=1400');
    lbImg.onload = () => {
      lbImg.style.opacity = 1;
    };
    lbTitle.textContent = el.dataset.title;
    lbSub.textContent = el.dataset.subtitle;
    lbCounter.textContent = `${current + 1} / ${visibleItems.length}`;
  }, 150);
}

function navigate(dir) {
  current = (current + dir + visibleItems.length) % visibleItems.length;
  updateLightbox();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => navigate(-1));
document.getElementById('lbNext').addEventListener('click', () => navigate(1));
document.querySelector('.lb-backdrop').addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowRight') navigate(1);
  if (e.key === 'ArrowLeft') navigate(-1);
  if (e.key === 'Escape') closeLightbox();
});

/* ---------- Init ---------- */
buildVisible();
