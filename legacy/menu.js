fetch('/menu.html')
  .then(response => {
    if (!response.ok) {
      throw new Error('Unable to load menu');
    }
    return response.text();
  })
  .then(html => {
    document.getElementById('menu').innerHTML = html;

    const currentPage = window.location.pathname;

    document.querySelectorAll('#navLinks a').forEach(link => {
      if (link.origin !== window.location.origin) return;

      if (
        link.pathname === currentPage ||
        (currentPage === '/' && link.pathname === '/index.html') ||
        (link.pathname !== '/' &&
         link.pathname.endsWith('/') &&
         currentPage.startsWith(link.pathname))
      ) {
        link.classList.add('active');
      }
    });
  })
  .catch(error => console.error(error));

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}