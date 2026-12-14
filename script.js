const filterButtons = document.querySelectorAll('.filter-btn');
const trendCards = document.querySelectorAll('.trend-card');
const exploreBtn = document.getElementById('exploreBtn');
const nextTipBtn = document.getElementById('nextTipBtn');
const spotlightText = document.getElementById('spotlightText');

const tips = [
  'Pair monochrome layers with one textured bag for extra dimension.',
  'Use a slim belt over oversized pieces to define shape elegantly.',
  'Try tonal footwear to visually elongate your outfit silhouette.',
  'Blend vintage jewelry with modern tailoring for balanced contrast.'
];

let tipIndex = 0;

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    trendCards.forEach((card) => {
      const matches = selected === 'all' || card.dataset.category === selected;
      card.style.display = matches ? 'block' : 'none';
    });
  });
});

exploreBtn.addEventListener('click', () => {
  document.getElementById('trends').scrollIntoView({ behavior: 'smooth' });
});

nextTipBtn.addEventListener('click', () => {
  tipIndex = (tipIndex + 1) % tips.length;
  spotlightText.textContent = tips[tipIndex];
});
