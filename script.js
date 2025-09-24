/* Basic form validation */
(function(){
  'use strict';
  function setupFormValidation(){
    const form = document.querySelector('form[data-validate]');
    if(!form) return;
    form.addEventListener('submit', e => {
      const required = form.querySelectorAll('[required]');
      const invalid = [];
      required.forEach(el => {
        if(!el.value.trim()) {
          el.classList.add('is-invalid');
          invalid.push(el);
        } else {
          el.classList.remove('is-invalid');
        }
      });
      if(invalid.length) {
        e.preventDefault();
        invalid[0].focus();
      }
    });
    form.addEventListener('input', e => {
      const t = e.target;
      if(t.matches('[required]') && t.value.trim()) t.classList.remove('is-invalid');
    });
    form.addEventListener('change', e => {
      const t = e.target;
      if(t.matches('[required]') && t.value.trim()) t.classList.remove('is-invalid');
    });
  }
  document.addEventListener('DOMContentLoaded', setupFormValidation);
})();
