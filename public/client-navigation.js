// Native details keeps the section menu usable even without JavaScript.
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  document.querySelectorAll('.client-explore[open]').forEach((menu) => {
    if (!menu.contains(event.target) || event.target.closest('a')) {
      menu.removeAttribute('open');
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  document.querySelectorAll('.client-explore[open]').forEach((menu) => {
    const heldFocus = menu.contains(document.activeElement);
    menu.removeAttribute('open');
    if (heldFocus) menu.querySelector('summary')?.focus();
  });
});
