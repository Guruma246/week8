
  // Button click animation
  const btn = document.querySelector('.btn-hover');
  btn.addEventListener('click', function() {
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 300);
  });

  // Fade in on page load (if you want to trigger via JS)
  window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.fade-in').classList.add('visible');
  });

  // Slide-box click animation
  const slideBox = document.querySelector('.slide-box');
  slideBox.addEventListener('click', function() {
    slideBox.classList.toggle('slide-active');
  });
