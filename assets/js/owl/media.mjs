/**
 * Real-app clips. Each <figure class="clip" data-clip data-poster> starts as its poster image. A <video> is added
 * (sources: MP4 then WebM; Safari loops H.264 reliably and VP9 WebM poorly) when the figure is within a screen of the viewport, plays muted and looped while visible,
 * and pauses when off-screen or when the tab is hidden. If autoplay is blocked, or Reduce Motion is on, the poster
 * stays and a Play button starts the clip.
 *
 * @param {ParentNode} root
 * @param {{reduced: boolean}} opts
 * @returns {{setReduced(r: boolean): void}}
 */
export function setupMedia(root, { reduced }) {
  let isReduced = reduced;
  const clips = [...root.querySelectorAll('figure.clip[data-clip]')].map((figure) => {
    const name = figure.dataset.clip;
    const clip = { figure, name, video: null, onScreen: false, userStarted: false, failed: false, wanted: false };
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'clip__play';
    button.textContent = 'Play';
    button.hidden = true;
    button.setAttribute('aria-label', `Play the ${name.replace(/-/g, ' ')} clip`);
    figure.append(button);
    clip.button = button;
    button.addEventListener('click', () => {
      clip.userStarted = true;
      ensureVideo(clip);
      play(clip);
    });
    return clip;
  });

  function ensureVideo(clip) {
    if (clip.video || clip.failed) return;
    const video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-hidden', 'true');
    video.poster = clip.figure.dataset.poster || '';
    for (const [ext, type] of [['mp4', 'video/mp4'], ['webm', 'video/webm']]) {
      const source = document.createElement('source');
      source.src = `/images/owl/clips/${clip.name}.${ext}`;
      source.type = type;
      video.append(source);
    }
    // A missing file leaves the poster in place; no error UI. An error on the first source only means the browser
    // moves on to the next one (MP4, then WebM), so only the last source, or the video itself, marks the clip failed.
    const fail = () => { clip.failed = true; clip.button.hidden = true; };
    video.addEventListener('error', fail);
    // The browser can pause a clip by itself (power saving, a decode hiccup). If it should be playing, try once more;
    // if the browser refuses, the Play button appears so the visitor is never left with a frozen picture.
    video.addEventListener('pause', () => { if (clip.wanted && !video.ended) play(clip); });
    video.addEventListener('ended', () => { if (clip.wanted) { video.currentTime = 0; play(clip); } });
    video.lastElementChild?.addEventListener('error', fail);
    clip.figure.querySelector('img')?.setAttribute('hidden', '');
    clip.figure.prepend(video);
    clip.video = video;
  }

  async function play(clip) {
    if (!clip.video || clip.failed) return;
    try {
      await clip.video.play();
      clip.button.hidden = true;
    } catch {
      clip.button.hidden = false;
    }
  }

  function sync(clip) {
    if (isReduced && !clip.userStarted) {
      clip.wanted = false;
      clip.video?.pause();
      clip.button.hidden = clip.failed;
      return;
    }
    if (clip.onScreen && !document.hidden) {
      clip.wanted = true;
      ensureVideo(clip);
      play(clip);
    } else {
      clip.wanted = false;
      clip.video?.pause();
    }
  }

  const near = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const clip = clips.find((c) => c.figure === entry.target);
          if (!clip) continue;
          clip.onScreen = entry.isIntersecting;
          sync(clip);
        }
      }, { rootMargin: '100% 0px' })
    : null;
  clips.forEach((c) => near?.observe(c.figure));
  document.addEventListener('visibilitychange', () => clips.forEach(sync));

  return {
    setReduced(r) {
      isReduced = r;
      clips.forEach(sync);
    },
  };
}
