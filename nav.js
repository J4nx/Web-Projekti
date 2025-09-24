/* Dynamic navigation: builds main nav & handles mobile collapse */
(function(){
  'use strict';
  const NAV_ITEMS = [
    { href: 'index.html', label: 'Etusivu' },
    { href: 'services.html', label: 'Palvelut' },
    { href: 'aboutus.html', label: 'Meistä' },
    { href: 'articles.html', label: 'Artikkelit' },
    { href: 'contact.html', label: 'Ota yhteyttä' }
  ];
  function currentFile(){
    let file = window.location.pathname.split('/').pop() || 'index.html';
    if(!file.includes('.')) file += '.html';
    return file.toLowerCase();
  }
  function build(file){
    const items = NAV_ITEMS.map(i => {
      const active = i.href.toLowerCase() === file;
      const attrs = active ? ' class="nav-link active" aria-current="page"' : ' class="nav-link"';
      return `<li class="nav-item"><a${attrs} href="${i.href}"><span class="nav-text">${i.label}</span></a></li>`;
    }).join('');
    return `<nav class="navbar navbar-expand-lg navbar-dark" aria-label="Päävalikko">\n  <div class="container">\n    <a class="navbar-brand" href="index.html"><span>PentFin</span></a>\n    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#primaryNav" aria-controls="primaryNav" aria-expanded="false" aria-label="Valikon vaihto">\n      <span class="navbar-toggler-icon"></span>\n    </button>\n    <div class="collapse navbar-collapse" id="primaryNav">\n      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">${items}</ul>\n    </div>\n  </div>\n</nav>`;
  }
  document.addEventListener('DOMContentLoaded', () => {
    const mount = document.querySelector('[data-nav]');
    if(!mount) return;
    mount.innerHTML = build(currentFile());
  // Outside click & Escape close
    const collapse = () => document.getElementById('primaryNav');
    const toggler = () => mount.querySelector('.navbar-toggler');
    function isShown(){
      const el = collapse();
      return el && el.classList.contains('show');
    }
    function closeMenu(opts){
      opts = opts || {};
      const el = collapse();
      const btn = toggler();
      if(el && isShown() && btn){
  // Prefer Bootstrap API if present
        if(window.bootstrap && window.bootstrap.Collapse){
          const inst = bootstrap.Collapse.getInstance(el) || new bootstrap.Collapse(el, { toggle:false });
            inst.hide();
        } else {
          el.classList.remove('show');
          btn.setAttribute('aria-expanded','false');
        }
  // Normalize state
        btn.classList.add('collapsed');
        btn.removeAttribute('data-active');
        btn.blur();
      }
    }
    // Click outside listener
    document.addEventListener('click', (evt) => {
      if(!isShown()) return;
      const nav = mount.querySelector('nav');
      if(!nav) return;
      const target = evt.target;
      if(nav.contains(target)) return; // clicked inside nav
      closeMenu({ refocus:false });
    });
  // Escape key
    document.addEventListener('keydown', (evt) => {
      if(evt.key === 'Escape' && isShown()) {
        closeMenu({ refocus:false });
      }
    });
  // Normalize toggler state
    const colEl = collapse();
    const btnEl = toggler();
    function normalize(){
      if(!btnEl) return;
      const expanded = btnEl.getAttribute('aria-expanded') === 'true';
      if(expanded){
        btnEl.classList.remove('collapsed');
      } else {
        btnEl.classList.add('collapsed');
      }
      // Ensure no stray .active class (legacy) remains
      btnEl.classList.remove('active');
    }
    if(colEl && btnEl){
      colEl.addEventListener('show.bs.collapse', () => {
        btnEl.setAttribute('aria-expanded','true');
        btnEl.classList.remove('collapsed');
        btnEl.classList.remove('active');
        normalize();
      });
      colEl.addEventListener('shown.bs.collapse', normalize);
      colEl.addEventListener('hide.bs.collapse', () => {
        btnEl.setAttribute('aria-expanded','false');
        btnEl.classList.add('collapsed');
        btnEl.classList.remove('active');
      });
  colEl.addEventListener('hidden.bs.collapse', () => { normalize(); const b = btnEl; if(b) b.blur(); });
  // Safety: re-normalize after toggler click
      mount.addEventListener('click', (e) => {
        if(e.target.closest('.navbar-toggler')){
          requestAnimationFrame(() => setTimeout(normalize, 50));
        }
      });
    }
  });
})();
