const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function closeMenu() {
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '打开导航菜单');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  mobileNav.hidden = isOpen;
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '打开导航菜单' : '关闭导航菜单');
});

mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

const dialog = document.querySelector('.image-dialog');
const dialogImage = dialog.querySelector('.dialog-image');
const closeDialogButton = dialog.querySelector('.dialog-close');

document.querySelectorAll('[data-image]').forEach((button) => {
  button.addEventListener('click', () => {
    dialogImage.src = button.dataset.image;
    dialogImage.alt = button.dataset.alt;
    dialog.showModal();
  });
});

closeDialogButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  const bounds = dialog.getBoundingClientRect();
  const isOutside = event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (isOutside) dialog.close();
});

const copyButton = document.querySelector('.copy-button');
copyButton.addEventListener('click', async () => {
  const code = document.querySelector('.code-panel code').textContent;
  const label = copyButton.querySelector('span');
  try {
    await navigator.clipboard.writeText(code);
    label.textContent = '已复制';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.code-panel code'));
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = '已选中，请复制';
  }
  window.setTimeout(() => { label.textContent = '复制'; }, 2400);
});
