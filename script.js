
const menuToggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
const notice=document.getElementById('notice');
if(menuToggle){menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.nav-links a').forEach(link=>{link.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');});});
function showNotice(){notice.classList.add('show');setTimeout(()=>notice.classList.remove('show'),2600);}
