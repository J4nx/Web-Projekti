/* Home page latest articles (enhancement): render newest 2 */
(function(){
  'use strict';
  document.addEventListener('DOMContentLoaded', function(){
    if(!window.ARTICLES || !Array.isArray(window.ARTICLES)) return; // nothing to do
    const list = document.getElementById('latest-articles');
    if(!list) return;

    // Sort by date desc (assuming ISO date strings) without mutating original
    const sorted = window.ARTICLES.slice().sort((a,b) => new Date(b.date) - new Date(a.date));
    const top = sorted.slice(0,2);
    if(!top.length) return;

    // Clear fallback
    const fallback = document.getElementById('latest-articles-fallback');
    if(fallback) fallback.remove();

    const frag = document.createDocumentFragment();
    const esc = (window.PF_UTIL && window.PF_UTIL.escapeHTML) ? window.PF_UTIL.escapeHTML : (s=>s);
    top.forEach(article => {
      // Basic validation of required fields
      if(!article.slug || !article.title || !article.date) return;
      const li = document.createElement('li');
      li.className = 'article-item';
      const url = 'article.html?slug=' + encodeURIComponent(article.slug);
      // Format date (keep original date string as datetime attribute)
      const dateObj = new Date(article.date);
      const dateFormatted = isNaN(dateObj) ? article.date : dateObj.toLocaleDateString('fi-FI');
      li.innerHTML = '<article>' +
        '<header>' +
        '<h3 class="h5 mb-1"><a href="'+url+'">'+ esc(article.title) +'</a></h3>' +
        '<time datetime="'+ article.date +'">'+ dateFormatted +'</time>' +
        '</header>' +
        '<p class="text-soft mb-0">'+ esc(article.summary || '') +'</p>' +
        '</article>';
      frag.appendChild(li);
    });

    list.appendChild(frag);
  });
})();
