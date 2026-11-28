const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-slug][data-category]')];
const groups = [...document.querySelectorAll('[data-browse]')];
function filterProjects(category) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  groups.forEach(group => {
    const matchingCount = [...group.querySelectorAll('[data-slug]')].filter(card => !card.hidden).length;
    const matching = matchingCount > 0;
    group.hidden = !matching;
    group.open = category === 'all' ? group.dataset.defaultOpen === 'true' : matching;
    group.querySelector('.group-count').textContent = `(${matchingCount})`;
  });
  const count = cards.filter(card => !card.hidden).length;
  document.getElementById('result-count').textContent = category === 'all'
    ? `${count} collection entries · ${cards.filter(card => card.dataset.collection === 'featured').length} featured projects`
    : `${count} matching ${count === 1 ? 'entry' : 'entries'} · Project scope is labeled on each card`;
}
filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
document.querySelectorAll('[data-jump-filter]').forEach(link => link.addEventListener('click', () => filterProjects(link.dataset.jumpFilter)));
