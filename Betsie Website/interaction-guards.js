function isEditableTarget(target) {
  return target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]');
}

document.addEventListener('contextmenu', function (event) {
  if (!isEditableTarget(event.target)) {
    event.preventDefault();
  }
});

document.addEventListener('copy', function (event) {
  if (!isEditableTarget(document.activeElement)) {
    event.preventDefault();
  }
});

document.addEventListener('cut', function (event) {
  if (!isEditableTarget(document.activeElement)) {
    event.preventDefault();
  }
});

document.addEventListener('keydown', function (event) {
  if (!isEditableTarget(event.target) && (event.ctrlKey || event.metaKey) && ['a', 'c', 'x'].includes(event.key.toLowerCase())) {
    event.preventDefault();
  }
});
