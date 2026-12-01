(() => {
  'use strict';

  const HIT_FRACTION = 0.5;
  const MEETING_POINT = 0.5;

  const home = document.querySelector('#HomePage');
  const story = document.querySelector('#StoryOutline');
  const track = document.querySelector('#StoryOutlineCTRL');
  const demon = document.querySelector('#monster');

  function makeVideo(file, label) {
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-label', label);
    video.src = file;
    return video;
  }

  // Home: the MP4 supplies the steps. CSS carries Bajie across the ground.
  const bajie = makeVideo('Bajie.mp4', 'Bajie walking');
  bajie.id = 'walking-bajie';
  bajie.loop = true;
  bajie.autoplay = true;
  bajie.poster = 'Bajie.png';

  home.querySelector('#Bajie-walk')?.remove();
  home.querySelector('#bajie')?.remove();
  home.append(bajie);

  // Story: hold the first frame until the characters meet.
  const wukong = makeVideo('Wukong.mp4', 'Wukong swinging his staff');
  wukong.id = 'Wukong';
  wukong.poster = 'Wukong.png';
  story.querySelector('#Wukong').replaceWith(wukong);

  const style = document.createElement('style');
  style.textContent = `
    #walking-bajie {
      position: absolute;
      z-index: 1;
      bottom: 12%;
      left: 0;
      width: min(26vw, 340px);
      height: auto;
      pointer-events: none;
      animation: cross-ground 12s linear infinite;
    }

    @keyframes cross-ground {
      from { left: 0; transform: translateX(0); }
      to   { left: 100%; transform: translateX(-100%); }
    }

    #StoryOutline {
      position: sticky;
      top: 0;
      justify-content: flex-start;
      gap: 0.75em;
    }

    #StoryOutline #Wukong,
    #StoryOutline #monster {
      position: absolute;
      bottom: 4%;
      height: auto;
      max-height: 48vh;
      object-fit: contain;
      object-position: bottom;
      pointer-events: none;
      animation: none;
    }

    #StoryOutline #Wukong {
      right: 50%;
      width: min(40vw, 490px);
    }

    #StoryOutline #monster {
      left: 50%;
      width: min(19vw, 230px);
      transform-origin: bottom center;
    }
  `;
  document.head.append(style);

  let attackStarted = false;
  let frame = 0;
  let approach = 0;

  function drawCharacters() {
    const visibleFraction = 0.3;
    const halfScene = story.clientWidth / 2;

    // Leave 30% of each character's own width inside the scene.
    const wukongStart = -halfScene + wukong.offsetWidth * visibleFraction;
    const demonStart = halfScene - demon.offsetWidth * visibleFraction;

    // Both offsets reach zero when the characters meet.
    const wukongX = wukongStart * (1 - approach);
    const demonX = demonStart * (1 - approach);

    let flight = 0;
    if (attackStarted && wukong.duration > 0) {
      const played = wukong.currentTime / wukong.duration;
      flight = Math.max(0, Math.min(1,
        (played - HIT_FRACTION) / (1 - HIT_FRACTION)
      ));
    }

    wukong.style.transform = `translateX(${wukongX}px)`;
    demon.style.transform =
      `translate(calc(${demonX}px + ${flight * 65}vw),
                ${-Math.sin(flight * Math.PI) * 16}vh)
      rotate(${flight * 75}deg)`;
  }

  function followSwing() {
    drawCharacters();
    if (!wukong.paused && !wukong.ended) {
      frame = requestAnimationFrame(followSwing);
    }
  }

  wukong.addEventListener('playing', () => {
    cancelAnimationFrame(frame);
    followSwing();
  });
  wukong.addEventListener('ended', drawCharacters);

  function updateStory() {
    const distance = Math.max(1, track.offsetHeight - story.offsetHeight);
    const progress = Math.max(0, Math.min(1,
      -track.getBoundingClientRect().top / distance
    ));

    approach = Math.min(1, progress / MEETING_POINT);

    if (progress >= MEETING_POINT && !attackStarted) {
      attackStarted = true;
      wukong.play().catch(() => {
        // A later scroll can retry if the browser interrupted playback.
        attackStarted = false;
      });
    } else if (progress < MEETING_POINT && attackStarted) {
      attackStarted = false;
      cancelAnimationFrame(frame);
      wukong.pause();
      wukong.currentTime = 0;
    }

    drawCharacters();
  }

  // Preserve the original navigation highlight.
  const links = document.querySelectorAll('nav a');
  const sections = document.querySelectorAll('section');

  function updateNavigation() {
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= innerHeight / 2) {
        active = section;
      }
    }
    for (const link of links) {
      link.classList.toggle('selected', link.hash === '#' + active.id);
    }
  }

  function onScroll() {
    updateStory();
    updateNavigation();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();