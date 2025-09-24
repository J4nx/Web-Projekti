// Unified site footer injection
(function(){
  'use strict';
  const placeholder = document.querySelector('[data-footer]');
  if(!placeholder) return;

  const year = new Date().getFullYear();
  // Current page for aria-current
  const path = location.pathname.split('/').pop() || 'index.html';

  const footerHTML = `
  <footer class="site-footer mt-auto" role="contentinfo">
    <div class="container">
      <div class="row g-4 mb-3 align-items-start">
        <div class="col-md-4 text-center">
          <h2 class="h6 mb-2">PentFin</h2>
          <p class="text-soft mb-0">Offensive security & jatkuva riskienhallinta.<br>Fokus todelliseen vaikutukseen.</p>
        </div>
        <div class="col-md-4 text-center">
          <h2 class="h6 mb-2">Navigaatio</h2>
          <ul class="footer-nav justify-content-center" aria-label="Footer-navigaatio">
            <li><a href="index.html" ${path==='index.html' ? 'aria-current="page"' : ''}>Etusivu</a></li>
            <li><a href="services.html" ${path==='services.html' ? 'aria-current="page"' : ''}>Palvelut</a></li>
            <li><a href="aboutus.html" ${path==='aboutus.html' ? 'aria-current="page"' : ''}>Meistä</a></li>
            <li><a href="articles.html" ${path==='articles.html' ? 'aria-current="page"' : ''}>Artikkelit</a></li>
            <li><a href="contact.html" ${path==='contact.html' ? 'aria-current="page"' : ''}>Ota yhteyttä</a></li>
          </ul>
        </div>
        <div class="col-md-4 text-center">
          <h2 class="h6 mb-2">Ota yhteyttä</h2>
          <address class="text-soft mb-2">security@pentfin.fi</address>
          <a class="btn btn-accent btn-sm" href="contact.html">Ota yhteyttä</a>
        </div>
      </div>
      <div class="d-flex flex-wrap justify-content-between align-items-center pt-3 border-top small">
        <p class="mb-0 text-soft">&copy; ${year} PentFin</p>
        <p class="mb-0 text-soft">Keskittyen todelliseen riskin pienentämiseen</p>
      </div>
    </div>
  </footer>`;

  placeholder.innerHTML = footerHTML;
})();
