const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const modal = document.querySelector('#image-modal');
const modalImage = modal?.querySelector('img');
const modalClose = modal?.querySelector('.modal-close');

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    if (!modal || !modalImage) return;
    modalImage.src = item.dataset.full;
    modalImage.alt = item.querySelector('img')?.alt || 'Foto galeri';
    modal.showModal();
  });
});

modalClose?.addEventListener('click', () => modal.close());
modal?.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
