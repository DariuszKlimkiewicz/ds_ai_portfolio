
// Otwieranie wybranego opisu projektu
function openProjectDetail() {
  const id = location.hash.slice(1);
  const panel = document.getElementById(id);

  if (panel && panel.matches('.portfolio-project details.project-detail')) {
    panel.open = true;
    panel.scrollIntoView({block: 'start'});
  }
}

document.addEventListener('click', function(event) {
  const link = event.target.closest('.portfolio-project a');
  if (!link) return;

  // Otwieranie opisu po kliknięciu kafelka
  if (link.matches('.project-nav-tile')) {
    const panel = document.getElementById(link.hash.slice(1));
    if (panel) panel.open = true;
  }

  // Zamykanie opisów przy powrocie do mapy
  if (link.textContent.trim() === 'Powrót do mapy projektu') {
    document.querySelectorAll(
      '.portfolio-project details.project-detail'
    ).forEach(panel => {
      panel.open = false;
    });
  }
});

window.addEventListener('hashchange', openProjectDetail);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', openProjectDetail);
} else {
  openProjectDetail();
}
