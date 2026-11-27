document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.concept-card'));
  const filters = Array.from(document.querySelectorAll('.filter-chip'));
  const frame = document.getElementById('previewFrame');
  const previewName = document.getElementById('previewName');
  const openFullBtn = document.getElementById('openFullBtn');
  const replayBtn = document.getElementById('replayBtn');

  let currentSrc = '15-kitap-sayfasi/index.html';

  function selectCard(card) {
    cards.forEach((c) => c.classList.remove('active'));
    card.classList.add('active');

    currentSrc = card.dataset.src;
    const num = card.querySelector('.card-num').textContent.split(' ')[0];
    const title = card.dataset.title;

    frame.src = currentSrc;
    previewName.textContent = `${num} — ${title}`;
    openFullBtn.href = currentSrc;
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => selectCard(card));
  });

  filters.forEach((chip) => {
    chip.addEventListener('click', () => {
      filters.forEach((f) => f.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;

      let firstVisible = null;
      cards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(' ');
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('filtered-out', !match);
        if (match && !firstVisible) firstVisible = card;
      });

      const activeVisible = cards.find((c) => c.classList.contains('active') && !c.classList.contains('filtered-out'));
      if (!activeVisible && firstVisible) {
        selectCard(firstVisible);
      }
    });
  });

  replayBtn.addEventListener('click', () => {
    frame.src = currentSrc;
  });
});
