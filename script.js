
const menuToggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
const notice=document.getElementById('notice');
if(menuToggle){menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.nav-links a').forEach(link=>{link.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');});});
function prepareEmail(event){
  event.preventDefault();
  const name=document.getElementById('requestName').value.trim();
  const email=document.getElementById('requestEmail').value.trim();
  const company=document.getElementById('requestCompany').value.trim();
  const message=document.getElementById('requestMessage').value.trim();
  const subject=encodeURIComponent('Sentinel Zero service inquiry');
  const body=encodeURIComponent(`Name: ${name}\nReply email: ${email}\nCompany: ${company}\n\nMessage:\n${message}`);
  window.location.href=`mailto:Sentinelzero.cybersecurity@gmail.com?subject=${subject}&body=${body}`;
  const notice=document.getElementById('notice');
  if(notice){notice.textContent='Your email app should open with a draft. Review it and press Send; nothing has been sent yet.';notice.classList.add('show');}
}
