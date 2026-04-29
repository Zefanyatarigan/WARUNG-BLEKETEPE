
document.querySelectorAll('[data-mobile-button]').forEach((button) => {
  const panel = document.getElementById(button.dataset.mobileButton);
  if (!panel) return;
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    panel.classList.toggle('hidden');
  });
});

const slider = document.querySelector('[data-slider]');
if (slider) {
  const slides = [...slider.querySelectorAll('[data-slide]')];
  const dots = [...document.querySelectorAll('[data-dot]')];
  const prev = document.querySelector('[data-prev]');
  const next = document.querySelector('[data-next]');
  let current = 0;

  function update(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('opacity-100', active);
      slide.classList.toggle('translate-x-0', active);
      slide.classList.toggle('relative', active);
      slide.classList.toggle('absolute', !active);
      slide.classList.toggle('inset-0', !active);
      slide.classList.toggle('opacity-0', !active);
      slide.classList.toggle('translate-x-4', !active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('bg-gold', i === current);
      dot.classList.toggle('opacity-100', i === current);
      dot.classList.toggle('bg-stone', i !== current);
      dot.classList.toggle('opacity-70', i !== current);
      dot.setAttribute('aria-pressed', String(i === current));
    });
  }

  prev?.addEventListener('click', () => update(current - 1));
  next?.addEventListener('click', () => update(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => update(i)));
  update(0);
}
