(() => {
  const scene = document.querySelector('.scene');
  const embers = document.querySelector('.embers');
  const fragments = document.querySelector('.fragments');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (min, max) => Math.random() * (max - min) + min;

  function makeFragment() {
    const el = document.createElement('i');
    el.className = 'fragment';
    el.style.left = `${rand(8, 92)}%`;
    el.style.top = `${rand(12, 85)}%`;
    el.style.setProperty('--x', `${rand(-95, 95)}px`);
    el.style.setProperty('--y', `${rand(-120, 120)}px`);
    el.style.setProperty('--duration', `${rand(5, 10)}s`);
    el.style.setProperty('--delay', `${rand(-9, 0)}s`);
    fragments.appendChild(el);
  }

  function makeTear() {
    if (document.hidden) return;
    const el = document.createElement('i');
    el.className = 'tear';
    el.style.left = `${rand(5, 95)}%`;
    el.style.top = `${rand(-8, 10)}%`;
    el.style.setProperty('--dx', `${rand(-90, 90)}px`);
    el.style.setProperty('--duration', `${rand(4.5, 8)}s`);
    embers.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }

  for (let i = 0; i < 13; i++) makeFragment();
  if (!reducedMotion) {
    let last = 0;
    const spawn = (time) => {
      if (time - last > 280) {
        makeTear();
        last = time;
      }
      requestAnimationFrame(spawn);
    };
    requestAnimationFrame(spawn);

    // Very small pointer parallax; disabled for touch-only devices.
    if (window.matchMedia('(pointer: fine)').matches) {
      let targetX = 0, targetY = 0, x = 0, y = 0;
      window.addEventListener('pointermove', (event) => {
        targetX = (event.clientX / innerWidth - .5) * 7;
        targetY = (event.clientY / innerHeight - .5) * 7;
      }, { passive: true });
      const move = () => {
        x += (targetX - x) * .025;
        y += (targetY - y) * .025;
        scene.style.setProperty('--px', `${x}px`);
        scene.style.setProperty('--py', `${y}px`);
        requestAnimationFrame(move);
      };
      requestAnimationFrame(move);
    }
  }
})();
