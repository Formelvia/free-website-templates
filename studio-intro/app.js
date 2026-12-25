document.documentElement.classList.add('js');
const b=document.querySelector('.menu'), n=document.querySelector('#nav');
b.addEventListener('click',()=>{const open=n.classList.toggle('open');b.setAttribute('aria-expanded',String(open));});
n.addEventListener('click',e=>{if(e.target.matches('a')){n.classList.remove('open');b.setAttribute('aria-expanded','false');}});
