document.addEventListener('DOMContentLoaded', () => {
  const progressEl = document.getElementById('progress');
  const toggleBtn = document.getElementById('toggle');
  const glitchBtn = document.getElementById('glitch');
  const randomBtn = document.getElementById('random');
  const status = document.getElementById('status');

  if (!progressEl || !toggleBtn || !glitchBtn || !randomBtn || !status) {
    console.error('Required DOM elements not found.');
    return;
  }

  let running = false;
  let direction = 1;
  let value = 0;
  let rafId = null;

  function updateUI() {
    progressEl.style.width = value + '%';
    status.textContent = `Progress: ${Math.round(value)}% — ${direction === 1 ? 'advancing' : 'retreating'}`;
  }

  function step() {
    const speed = 0.2 + Math.abs(Math.sin(performance.now() / 1000)) * 1.2;
    value += direction * speed;
    if (value >= 100) {
      value = 100;
      setTimeout(() => { direction = -1; }, 600);
    } else if (value <= 0) {
      value = 0;
      setTimeout(() => { direction = 1; }, 500);
    }
    updateUI();
    rafId = requestAnimationFrame(step);
  }

  toggleBtn.addEventListener('click', () => {
    running = !running;
    if (running) {
      toggleBtn.textContent = 'Stop';
      status.textContent = 'Working... very hard';
      rafId = requestAnimationFrame(step);
    } else {
      toggleBtn.textContent = 'Start';
      status.textContent = 'Paused (still useless)';
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  glitchBtn.addEventListener('click', () => {
    progressEl.classList.toggle('glitch');
  });

  randomBtn.addEventListener('click', () => {
    value = Math.random() * 100;
    direction = Math.random() > 0.5 ? 1 : -1;
    updateUI();
  });

  updateUI();
  status.textContent = 'Idle';
});

document.getElementById('uselessButton').addEventListener('click', function() {
    alert("You clicked the button for no reason!");
    const randomText = ["This is pointless!", "Why are you still here?", "Clicking is overrated!", "Nothing to see here!", "You found a secret... not really!"];
    const randomIndex = Math.floor(Math.random() * randomText.length);
    document.body.append(randomText[randomIndex]);
});