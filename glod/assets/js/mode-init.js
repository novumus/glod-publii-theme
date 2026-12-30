/* Loaded before styles: no dependency on storage being available. */
(function () {
  'use strict';
  var root = document.documentElement;
  var mode = root.dataset.mode || 'system';
  try { var saved = localStorage.getItem('glod-mode'); if (['light', 'dark', 'system'].includes(saved)) mode = saved; } catch (_) {}
  root.dataset.mode = mode;
})();
