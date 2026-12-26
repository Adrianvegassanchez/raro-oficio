const nav = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
function menu(open) {
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
  toggle.querySelector('use').setAttribute('href',open?'#cross':'#list');
}
toggle.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener('click',e => {
  if(!toggle.contains(e.target) && nav.classList.contains('open')) menu(false);
});
