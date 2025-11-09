// main.js - small helpers for UI
(function(){
  const y = new Date().getFullYear();
  const yEls = document.querySelectorAll('#year, #year2');
  yEls.forEach(el => el && (el.textContent = y));
})();