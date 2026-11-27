// Keep links to sections of the previous homepage working after the move.
const portfolioSections = new Set([
  '#portfolio', '#galeria', '#filmes', '#servicos', '#equipamentos',
  '#sobre-mim', '#frx', '#avaliacoes', '#parceiros', '#offer', '#frame-gallery',
]);

function openPreviousSection() {
  const hash = window.location.hash;
  if (hash === '#info') {
    window.location.replace('/contratacao/');
  } else if (portfolioSections.has(hash)) {
    window.location.replace(`/portfolio/${hash}`);
  }
}

openPreviousSection();
window.addEventListener('hashchange', openPreviousSection);
