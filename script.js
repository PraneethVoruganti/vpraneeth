document.addEventListener('DOMContentLoaded', function () {
  var reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(function (el) { observer.observe(el); });
});

document.addEventListener('DOMContentLoaded', function () {
  var tabs = document.querySelectorAll('.artifact-tab');
  var indexCards = document.querySelectorAll('.artifact-index-card');
  var panels = document.querySelectorAll('[data-panel]');

  function activateTab(target, scrollToPanel) {
    tabs.forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-tab') === target);
    });
    indexCards.forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-tab') === target);
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-panel') !== target;
    });
    if (scrollToPanel) {
      var activePanel = document.querySelector('[data-panel="' + target + '"]');
      if (activePanel) {
        activePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateTab(tab.getAttribute('data-tab'), false);
    });
  });

  indexCards.forEach(function (card) {
    card.addEventListener('click', function () {
      activateTab(card.getAttribute('data-tab'), true);
    });
  });
});
