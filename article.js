(function(){
  'use strict';
  // Interaction modality tracking to apply focus only for keyboard users.
  let lastInput = 'mouse';
  window.addEventListener('keydown', function(){ lastInput = 'keyboard'; }, { capture:true, passive:true });
  window.addEventListener('mousedown', function(){ lastInput = 'mouse'; }, { capture:true, passive:true });
  window.addEventListener('pointerdown', function(e){ if(e.pointerType !== 'keyboard') lastInput = 'mouse'; }, { capture:true, passive:true });

  function getSlug(){
    const params = new URLSearchParams(location.search);
    return params.get('slug');
  }
  function formatDate(iso){
    if(!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('fi-FI', { year:'numeric', month:'numeric', day:'numeric' });
    } catch(e){ return iso; }
  }
  function escapeHTML(str){
    if(window.PF_UTIL && window.PF_UTIL.escapeHTML) return window.PF_UTIL.escapeHTML(str);
    return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
  }
  function updateBasicMeta(opts){
    const { title, description, url } = opts;
    const descEl = document.getElementById('meta-description');
    if(descEl) descEl.setAttribute('content', description);
    const map = [
      ['#og-title','property','og:title', title],
      ['#og-description','property','og:description', description],
      ['#og-url','property','og:url', url],
      ['#twitter-title','name','twitter:title', title],
      ['#twitter-description','name','twitter:description', description]
    ];
    map.forEach(([sel, attr, name, val]) => {
      const el = document.querySelector(sel);
      if(el && val) el.setAttribute('content', val);
    });
    const can = document.getElementById('canonical');
    if(can) can.setAttribute('href', url);
  }
  function injectArticleJSONLD(article, canonicalUrl){
    const existing = document.getElementById('article-jsonld');
    if(existing) existing.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'article-jsonld';
    const json = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': article.title,
      'description': article.summary || article.title,
      'datePublished': article.date,
      'dateModified': article.date,
      'mainEntityOfPage': canonicalUrl,
      'author': { '@type': 'Organization', 'name': 'PentFin' },
      'publisher': { '@type': 'Organization', 'name': 'PentFin' }
    };
    script.textContent = JSON.stringify(json);
    document.head.appendChild(script);
  }
  function notFound(){
    document.title = 'Artikkeli ei löytynyt | PentFin';
    const title = document.getElementById('article-title');
    const meta = document.getElementById('article-meta');
    const body = document.getElementById('article-body');
    title.textContent = 'Artikkelia ei löytynyt';
    meta.textContent = '';
    body.innerHTML = '<p class="text-soft">Tarkista linkki tai palaa <a href="articles.html">artikkeleihin</a>.</p>';
    // Add noindex for not found cases to avoid thin content indexing
    let robots = document.querySelector('meta[name="robots"]');
    if(!robots){
      robots = document.createElement('meta');
      robots.setAttribute('name','robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content','noindex,follow');
  }
  function buildCanonical(slug){
    // Keep consistent with site domain; query parameter canonical acceptable here
    return 'https://www.pentfin.example/article.html?slug=' + encodeURIComponent(slug);
  }
  function deriveDescription(article){
    if(article.summary) return article.summary.slice(0, 155);
    // naive text extraction from body (strip tags)
    const tmp = document.createElement('div');
    tmp.innerHTML = article.body || '';
    const text = tmp.textContent || '';
    return text.trim().slice(0, 155) || 'PentFin artikkeli';
  }
  function render(article){
    const canonicalUrl = buildCanonical(article.slug);
    document.title = article.title + ' | PentFin';
    const title = document.getElementById('article-title');
    const meta = document.getElementById('article-meta');
    const body = document.getElementById('article-body');
    const footer = document.getElementById('article-footer');
    title.textContent = article.title;
    meta.textContent = formatDate(article.date);
  // TRUST BOUNDARY: article.body is curated internal HTML (not user input). If source changes, sanitize before assignment.
  body.innerHTML = article.body;
    if(article.tags && article.tags.length){
      footer.innerHTML = '<strong>Tagit:</strong> ' + article.tags.map(t => `<span>${escapeHTML(t)}</span>`).join(', ');
    }
    const description = deriveDescription(article);
    updateBasicMeta({ title: article.title + ' | PentFin', description, url: canonicalUrl });
    injectArticleJSONLD(article, canonicalUrl);
    if(lastInput === 'keyboard' && title && title.focus){
      try { title.focus(); } catch(_){ /* noop */ }
    }
  }
  function init(){
    if(!window.ARTICLES){ return notFound(); }
    const slug = getSlug();
    if(!slug){ return notFound(); }
    const article = window.ARTICLES.find(a => a.slug === slug);
    if(!article) return notFound();
    render(article);
  }
  if(document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
