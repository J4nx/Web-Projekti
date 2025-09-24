// Render full article list (newest first)
(function(){
  'use strict';
  const esc = (window.PF_UTIL && window.PF_UTIL.escapeHTML) ? window.PF_UTIL.escapeHTML : (s=>s);
  function formatDate(iso){
    const d = new Date(iso);
    if(isNaN(d)) return esc(iso);
    // FI format: D.M.YYYY
    return d.getDate() + '.' + (d.getMonth()+1) + '.' + d.getFullYear();
  }
  function render(){
    if(!window.ARTICLES) return;
    const ul = document.getElementById('articles-list');
    if(!ul) return;
    // Clear existing fallback items
    while(ul.firstChild) ul.removeChild(ul.firstChild);
    const sorted = [...window.ARTICLES].sort((a,b) => new Date(b.date) - new Date(a.date));
    sorted.forEach(a => {
      const li = document.createElement('li');
      li.className = 'article-item';
      const article = document.createElement('article');
      const header = document.createElement('header');
      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-1';
      const link = document.createElement('a');
      link.href = 'article.html?slug=' + encodeURIComponent(a.slug);
  link.textContent = a.title; // textContent auto-escapes
      h3.appendChild(link);
      const time = document.createElement('time');
      time.dateTime = a.date;
      time.textContent = formatDate(a.date);
      header.appendChild(h3);
      header.appendChild(time);
      const p = document.createElement('p');
      p.className = 'text-soft mb-0';
  p.textContent = a.summary; // textContent auto-escapes
      article.appendChild(header);
      article.appendChild(p);
      li.appendChild(article);
      ul.appendChild(li);
    });
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
