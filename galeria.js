const viewer = document.querySelector('.viewer');
const shots = [...document.querySelectorAll('.shot')];
const zoom = viewer.querySelector('#zoom');
const counter = viewer.querySelector('[aria-live]');
let active = 0;
function selectShot(index) {
  active = (index + shots.length) % shots.length;
  const image = shots[active].querySelector('img');
  zoom.src = image.src;
  zoom.alt = image.alt;
  counter.textContent = (active + 1) + ' / ' + shots.length;
}
shots.forEach((button,index) => {
  button.onclick = () => {
    selectShot(index);
    viewer.showModal();
  };
});
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.paging button:first-child').onclick = () => selectShot(active - 1);
viewer.querySelector('.paging button:last-child').onclick = () => selectShot(active + 1);
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') selectShot(active - 1);
  if (event.key === 'ArrowRight') selectShot(active + 1);
});
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
