const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.getElementById('openInvite').addEventListener('click', () => {
  document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
  showToast('A little photo album, just for us ♡');
});

document.getElementById('yesBtn').addEventListener('click', () => {
  const success = document.getElementById('successMessage');
  success.hidden = false;
  document.getElementById('rsvpHint').textContent = 'excellent choice. the cat council approves.';
  success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  launchHearts();
});

document.getElementById('maybeBtn').addEventListener('click', () => {
  const hints = [
    'the tiny cat is now doing the biggest puppy eyes 🥺',
    'counter-offer: unlimited quality time with me?',
    'the cat council would like you to reconsider ♡',
    'pspspsps… pretty please?'
  ];
  showToast(hints[Math.floor(Math.random() * hints.length)]);
});

function launchHearts() {
  const symbols = ['♡', '♥', '✦', '🐾'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('span');
    el.textContent = symbols[i % symbols.length];
    el.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:105vh;z-index:20;color:${i%2?'#b8756e':'#c69b79'};font-size:${16+Math.random()*18}px;pointer-events:none;transition:transform 2.2s ease,opacity 2.2s ease`;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translateY(-${75+Math.random()*75}vh) rotate(${Math.random()*100-50}deg)`;
      el.style.opacity = '0';
    });
    setTimeout(() => el.remove(), 2400);
  }
}
