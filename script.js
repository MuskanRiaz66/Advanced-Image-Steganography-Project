 

const buttons = document.querySelectorAll('.tab-btn');
const encodeSection = document.querySelector('.encode-section');
const decodeSection = document.querySelector('.decode-section');
const aboutSection = document.querySelector(".details-section");

function showSection(sectionName) {
  buttons.forEach(btn => btn.classList.remove('active'));

  const activeBtn = Array.from(buttons).find(btn => btn.textContent.toLowerCase() === sectionName);
  if (activeBtn) activeBtn.classList.add('active');

  encodeSection.style.display = sectionName === 'encode' ? 'block' : 'none';
  decodeSection.style.display = sectionName === 'decode' ? 'block' : 'none';
  aboutSection.style.display = sectionName === 'about' ? 'block' : 'none';
}

showSection('encode');

