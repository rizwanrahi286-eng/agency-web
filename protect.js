/* Weblitex content protection (owner request 2026-12-09).
   Images/logo: no drag, no right-click save. Page text: not selectable.
   Form fields stay selectable/usable; links and buttons untouched. */
(function () {
  'use strict';

  var css = [
    'body { -webkit-user-select: none; -moz-user-select: none; user-select: none; }',
    'input, textarea, select, [contenteditable="true"] {',
    '  -webkit-user-select: text; -moz-user-select: text; user-select: text; }',
    'img { -webkit-user-drag: none; user-drag: none; }'
  ].join('\n');

  var style = document.createElement('style');
  style.setAttribute('data-weblitex-protect', '');
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function lockImages(root) {
    var imgs = (root || document).querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].setAttribute('draggable', 'false');
    }
  }

  function isImageTarget(el) {
    while (el && el !== document.body) {
      if (el.tagName === 'IMG' || el.tagName === 'PICTURE' ||
          (el.classList && (el.classList.contains('logo') ||
                            el.classList.contains('brand')))) {
        return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  document.addEventListener('contextmenu', function (e) {
    if (isImageTarget(e.target)) e.preventDefault();
  });

  document.addEventListener('dragstart', function (e) {
    if (isImageTarget(e.target)) e.preventDefault();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { lockImages(); });
  } else {
    lockImages();
  }
})();
