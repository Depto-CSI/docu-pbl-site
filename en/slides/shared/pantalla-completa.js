// Pantalla completa real (Fullscreen API). Dentro de un iframe necesita allowfullscreen en el iframe.
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  else document.exitFullscreen();
}
// dentro de un iframe el sitio anfitrión ya pone su botón de pantalla completa: no repetirlo
if (window.parent !== window) document.getElementById('fullscreen-btn').hidden = true;
document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);
document.addEventListener('keydown', (e) => {
  if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') toggleFullscreen();
  }
});
