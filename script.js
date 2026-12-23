const header=document.querySelector('.site-header');
const menu=document.querySelector('.menu-button');
const mobile=document.querySelector('#mobile-nav');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>8),{passive:true});
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));mobile.hidden=open;});
mobile.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');mobile.hidden=true;}));
