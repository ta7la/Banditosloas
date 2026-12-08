const ageGate = document.getElementById('ageGate');
const enterBtn = document.getElementById('enterBtn');
const leaveBtn = document.querySelector('.age-leave');

if (localStorage.getItem('banditoAgeConfirmed') === 'yes') {
  ageGate.classList.remove('show');
} else {
  ageGate.classList.add('show');
}
enterBtn.addEventListener('click', () => {
  localStorage.setItem('banditoAgeConfirmed', 'yes');
  ageGate.classList.remove('show');
});

const details = {
  alfcasino: { title: 'AlfCasino', text: 'Willkommenspaket\nBonus: Welcome Package\nWager: 40x\nMax. Einsatz: 5 €\nMaximaler Bonus abhängig vom Level.' },
  spinbetter: { title: 'SpinBetter', text: 'Willkommensangebot\nBonus: 1.000 € + 250 Freispiele\nMax. Bonus: 1.000 €\nWager: 30x\nMax. Einsatz: 5 €.' },
  shinywilds: { title: 'Shiny Wilds', text: 'Bonusangebot\nBonus: 200 % bis 500 €\nCashback: 20 %\nWager: 35x\nMax. Einsatz: 3 €.' },
  sportuna: { title: 'Sportuna', text: 'Rakeback-Angebot\nDeal: 100 % bis 700 €\nCashback: 15 %\nWager: 10x.' }
};
const modal = document.getElementById('detailsModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
function closeModal(){ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); }
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-details]');
  if (trigger) {
    const item = details[trigger.dataset.details];
    if (!item) return;
    modalTitle.textContent = item.title;
    modalText.textContent = item.text;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
  }
  if (event.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
