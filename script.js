(() => {
  const splash = document.getElementById('siteSplash');
  // Always begin at the top when the guide page opens or refreshes.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    window.setTimeout(() => splash?.classList.add('is-hidden'), 1500);
  }, { once: true });
  const modal = document.getElementById('videoModal');
  const panel = modal.querySelector('.modal-panel');
  const holder = document.getElementById('modalVideo');
  const title = document.getElementById('modalTitle');
  const closeButton = document.getElementById('closeModal');
  const fullscreenButton = document.getElementById('fullscreenButton');
  let previousFocus = null;

  function openVideo(card) {
    const player = card.querySelector('.tutorial-player');
    const id = player.dataset.videoId;
    const videoTitle = player.dataset.videoTitle || 'فيديو فواتيري أوفلاين';
    previousFocus = document.activeElement;
    title.textContent = videoTitle;
    holder.replaceChildren();

    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`;
    frame.title = videoTitle;
    frame.loading = 'eager';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    holder.appendChild(frame);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeButton.focus();
  }

  function closeVideo() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    holder.replaceChildren(); // Stop playback immediately.
    if (document.fullscreenElement) document.exitFullscreen?.();
    previousFocus?.focus?.();
  }

  document.querySelectorAll('.tutorial-play').forEach(button => {
    button.addEventListener('click', () => openVideo(button.closest('.tutorial-card')));
  });
  closeButton.addEventListener('click', closeVideo);
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeVideo));
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) await panel.requestFullscreen();
      else await document.exitFullscreen();
    } catch (_) {
      // The modal remains usable if fullscreen is unavailable in the browser.
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeVideo();
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();