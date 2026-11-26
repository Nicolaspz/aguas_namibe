(function () {
  const video = document.querySelector('.hero-background-video');
  const hero = document.querySelector('#section_1');

  if (!video || !hero) return;

  const startVolume = 0.3;
  const fadeDuration = 4000;
  let fadeTimer = null;
  let isVisible = false;
  let fadeStarted = false;

  function silence() {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    video.volume = 0;
    video.muted = true;
    fadeStarted = false;
  }

  function playFadeOut() {
    if (!isVisible || fadeStarted || document.visibilityState === 'hidden') return;

    fadeStarted = true;
    video.volume = startVolume;
    video.muted = false;

    function beginFade() {
      if (!isVisible || document.visibilityState === 'hidden') {
        silence();
        return;
      }

      const startedAt = performance.now();
      fadeTimer = setInterval(function () {
        const progress = Math.min((performance.now() - startedAt) / fadeDuration, 1);
        video.volume = startVolume * (1 - progress);

        if (progress >= 1) {
          clearInterval(fadeTimer);
          fadeTimer = null;
          video.muted = true;
        }
      }, 50);
    }

    const playRequest = video.play();
    if (playRequest && typeof playRequest.then === 'function') {
      playRequest.then(beginFade).catch(function () {
        video.muted = true;
        video.volume = 0;
        fadeStarted = false;
      });
    } else {
      beginFade();
    }
  }

  const observer = new IntersectionObserver(function (entries) {
    isVisible = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.35;
    if (isVisible) {
      playFadeOut();
    } else {
      silence();
    }
  }, { threshold: [0, 0.35] });

  observer.observe(hero);

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      silence();
    } else if (isVisible) {
      playFadeOut();
    }
  });
})();
