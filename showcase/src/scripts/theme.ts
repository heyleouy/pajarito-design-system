/** Showcase-only: switch the documented theme (system / dark / light) without reloading. */
const root = document.documentElement;
for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-set-theme]')) {
  btn.addEventListener('click', () => {
    const v = btn.dataset.setTheme!;
    if (v === 'system') root.removeAttribute('data-theme');
    else root.dataset.theme = v;
    for (const b of document.querySelectorAll('[data-set-theme]')) b.setAttribute('aria-pressed', String(b === btn));
  });
}
for (const opener of document.querySelectorAll<HTMLElement>('[data-open]')) {
  opener.addEventListener('click', () => (document.getElementById(opener.dataset.open!) as HTMLDialogElement).showModal());
}
for (const closer of document.querySelectorAll<HTMLElement>('[data-close]')) {
  closer.addEventListener('click', () => closer.closest('dialog')?.close());
}
