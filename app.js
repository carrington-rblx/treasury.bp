const menuToggle=document.getElementById('menuToggle');
const mobilePanel=document.getElementById('mobilePanel');
const searchToggle=document.getElementById('searchToggle');
const searchPanel=document.getElementById('searchPanel');
menuToggle.addEventListener('click',()=>{const open=mobilePanel.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));searchPanel.classList.remove('open');});
searchToggle.addEventListener('click',()=>{searchPanel.classList.toggle('open');mobilePanel.classList.remove('open');if(searchPanel.classList.contains('open'))document.getElementById('searchInput').focus();});
mobilePanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobilePanel.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
searchPanel.addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('searchInput').value.trim();if(q)window.open('https://www.whitehouse.gov/?s='+encodeURIComponent(q),'_blank','noopener');});
document.getElementById('newsletter').addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletterMessage').textContent='Thanks — this demo form does not submit or store your email.';e.currentTarget.reset();});
