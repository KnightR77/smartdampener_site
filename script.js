const themeButton = document.querySelector('.theme-toggle');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const next = theme === 'light' ? 'dark' : 'light';
  themeButton.textContent = `${next[0].toUpperCase() + next.slice(1)} mode`;
  themeButton.setAttribute('aria-label', `Switch to ${next} theme`);
}
try { setTheme(localStorage.getItem('smartdampener-theme') === 'light' ? 'light' : 'dark'); } catch { setTheme('dark'); }
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(theme);
  try { localStorage.setItem('smartdampener-theme', theme); } catch {}
});
document.querySelector('#copy-citation').addEventListener('click', async (event) => {
  const citation = document.querySelector('#citation');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    event.target.textContent = 'Copied';
    status.textContent = 'Citation copied to clipboard.';
    setTimeout(() => { event.target.textContent = 'Copy citation'; }, 2000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Press Control+C or Command+C to copy.';
    event.target.textContent = 'Selected — press Ctrl/Cmd+C';
  }
});
document.querySelectorAll('model-viewer').forEach(viewer => {
  viewer.addEventListener('error', () => {
    viewer.querySelector('.model-loading').textContent = '3D preview unavailable. Download the original GLB below.';
    viewer.showPoster?.();
  });
});
setTimeout(() => {
  if (!customElements.get('model-viewer')) {
    document.querySelectorAll('.model-loading').forEach(label => {
      label.textContent = '3D preview needs an internet connection. Download the original GLB below.';
    });
  }
}, 15000);
