const typedTitle = document.getElementById('typedTitle');
const filterButtons = document.querySelectorAll('.filter-btn');
const trendCards = document.querySelectorAll('.trend-card');
const exploreBtn = document.getElementById('exploreBtn');
const nextTipBtn = document.getElementById('nextTipBtn');
const spotlightText = document.getElementById('spotlightText');

const titleText = 'Fashion Styles and Trends';
let charIndex = 0;

function typeTitle() {
  if (charIndex <= titleText.length) {
    typedTitle.textContent = titleText.slice(0, charIndex);
    charIndex += 1;
    setTimeout(typeTitle, 80);
  }
}

typeTitle();

const tips = [
  'Pair monochrome layers with one textured accessory for depth.',
  'Use a soft oversized blazer to contrast slim trousers.',
  'Balance a vintage piece with modern minimal footwear.',
  'Echo one accent color across your top and accessories.'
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
