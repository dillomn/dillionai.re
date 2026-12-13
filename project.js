// Screenshot viewer: click a thumbnail to open it over the page.
// Click anywhere or press Esc to close, arrow keys to flip through.
const links = [...document.querySelectorAll('.shots a')];

if (links.length) {
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  const img = document.createElement('img');
  const caption = document.createElement('p');
  viewer.append(img, caption);
  document.body.append(viewer);

  let current = 0;
  const show = (n) => {
    current = (n + links.length) % links.length;
    const link = links[current];
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('figcaption')?.textContent ?? '';
  };

  links.forEach((link, n) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let new tab clicks through
      e.preventDefault();
      show(n);
      viewer.showModal();
    });
  });

  viewer.addEventListener('click', () => viewer.close());
  document.addEventListener('keydown', (e) => {
    if (!viewer.open) return;
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
}
