// Briefing player: a narrated presentation built from HTML scenes, not a video file.
// One clock drives everything. With sound it is the <audio> element's position; without sound
// (no audio file, load error, or playback refused) it is a timer, and the captions carry the text.
(() => {
  const d = document;
  const root = d.querySelector('[data-player]');
  if (!root) return;
  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  const dur = Number(root.dataset.dur);
  const productAt = Number(root.dataset.productAt);
  const cues = $$('.cap').map((el) => ({ el, t: Number(el.dataset.t), scene: d.getElementById('sc-' + el.dataset.sc), step: Number(el.dataset.st) }));
  // The chapter list sits next to the player, not inside it.
  const chapters = Array.from(d.querySelectorAll('[data-ch]')).map((el) => ({ el, t: Number(el.dataset.t) }));
  // Per scene: the parts that appear ([data-s], optionally until [data-u]) or light up ([data-on]) at a step.
  const scenes = $$('.sc').map((el) => ({
    el,
    parts: Array.from(el.querySelectorAll('[data-s],[data-on]')).map((p) => ({
      el: p,
      cls: p.hasAttribute('data-on') ? 'hot' : 'on',
      from: Number(p.dataset.s || p.dataset.on),
      until: p.dataset.u ? Number(p.dataset.u) : Infinity,
    })),
  }));
  if (!cues.length || !(dur > 0)) return;

  const seek = $('[data-seek]');
  const cur = $('[data-cur]');
  const hot = d.querySelector('[data-hot]');
  const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const track = (event, data) => {
    (window.dataLayer = window.dataLayer || []).push(Object.assign({ event }, data));
    if (typeof window.gtag === 'function') window.gtag('event', event, data);
    if (typeof window.fbq === 'function') window.fbq('trackCustom', event, data);
  };

  let audio = null;
  let t = 0; // position in seconds; the single source of truth while no audio is playing
  let playing = false;
  let rate = 1;
  let last = 0;
  let raf = 0;
  let started = false;
  let cue = -1;
  let shownSec = -1;
  const marks = [25, 50, 75, 95];

  const goSilent = () => {
    if (audio) audio.pause();
    audio = null;
    root.classList.add('is-silent');
    last = performance.now();
    if (started) track('vsl_sound_failed', {});
  };

  if (root.dataset.audio) {
    audio = new Audio();
    audio.preload = 'none';
    audio.src = root.dataset.audio;
    audio.addEventListener('error', goSilent);
    audio.addEventListener('loadedmetadata', () => {
      // A position chosen before the file was loaded (chapter click, seek bar).
      if (audio && Math.abs(audio.currentTime - t) > 0.3) audio.currentTime = t;
    });
    audio.addEventListener('ended', () => finish());
  } else {
    root.classList.add('is-silent');
    const note = $('[data-note]');
    if (note) note.textContent = note.dataset.silent;
  }

  // Show the caption, scene and scene step that belong to a position.
  const paint = (time) => {
    let i = 0;
    while (i + 1 < cues.length && cues[i + 1].t <= time) i++;
    if (i !== cue) {
      if (cue >= 0) cues[cue].el.classList.remove('is-on');
      const c = cues[i];
      c.el.classList.add('is-on');
      for (const s of scenes) {
        const on = s.el === c.scene;
        s.el.classList.toggle('is-on', on);
        if (on) s.el.dataset.step = c.step;
        else s.el.removeAttribute('data-step');
        for (const p of s.parts) p.el.classList.toggle(p.cls, on && c.step >= p.from && c.step < p.until);
      }
      cue = i;
      let ch = 0;
      while (ch + 1 < chapters.length && chapters[ch + 1].t <= c.t + 0.1) ch++;
      chapters.forEach((x, n) => {
        x.el.classList.toggle('is-on', n === ch);
        if (n === ch) x.el.setAttribute('aria-current', 'true');
        else x.el.removeAttribute('aria-current');
      });
    }
    const sec = Math.floor(time);
    if (sec !== shownSec) {
      shownSec = sec;
      cur.textContent = fmt(time);
      seek.setAttribute('aria-valuetext', fmt(time));
    }
    if (d.activeElement !== seek || !playing) seek.value = time;
    seek.style.setProperty('--p', ((time / dur) * 100).toFixed(2) + '%');
    if (hot) hot.classList.toggle('is-hot', time >= productAt);
    while (started && marks.length && (time / dur) * 100 >= marks[0]) track('vsl_progress', { percent: marks.shift() });
  };

  const position = () => (audio && audio.readyState > 0 ? audio.currentTime : t);

  const finish = () => {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(raf);
    if (audio) audio.pause();
    t = dur;
    paint(dur);
    root.classList.remove('is-playing');
    root.classList.add('is-ended');
    track('vsl_complete', {});
  };

  const frame = (now) => {
    if (!playing) return;
    if (audio) {
      t = position();
    } else {
      // Timer mode. A background tab stops animation frames; never jump ahead when it returns.
      t = Math.min(dur, t + Math.min(0.25, (now - last) / 1000) * rate);
    }
    last = now;
    if (t >= dur - 0.03) return finish();
    paint(t);
    raf = requestAnimationFrame(frame);
  };

  const seekTo = (v) => {
    t = Math.max(0, Math.min(dur, v));
    if (audio && audio.readyState > 0) audio.currentTime = t;
    if (t < dur - 0.03) root.classList.remove('is-ended');
    paint(t);
  };

  const play = () => {
    if (t >= dur - 0.03) seekTo(0);
    playing = true;
    root.classList.add('is-started', 'is-playing');
    root.classList.remove('is-ended');
    if (audio) {
      audio.playbackRate = rate;
      const p = audio.play();
      // Refused or failed playback falls back to the timer; a pause() racing the play() is not a failure.
      if (p && p.catch) p.catch((e) => e && e.name !== 'AbortError' && audio && goSilent());
    }
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
    if (!started) {
      started = true;
      track('vsl_play', { mode: audio ? 'sound' : 'captions' });
    }
  };

  const pause = () => {
    playing = false;
    cancelAnimationFrame(raf);
    if (audio) audio.pause();
    root.classList.remove('is-playing');
  };

  const toggle = () => (playing ? pause() : play());

  $('[data-start]').addEventListener('click', play);
  $('[data-toggle]').addEventListener('click', toggle);
  $('[data-stage]').addEventListener('click', (e) => {
    if (!e.target.closest('button,a')) toggle();
  });
  $('[data-replay]').addEventListener('click', () => {
    seekTo(0);
    play();
  });
  seek.addEventListener('input', () => seekTo(Number(seek.value)));
  chapters.forEach((c) =>
    c.el.addEventListener('click', () => {
      seekTo(c.t);
      play();
      track('vsl_chapter', { chapter: chapters.indexOf(c) + 1 });
    })
  );

  const rates = [1, 1.25, 1.5];
  const rateBtn = $('[data-rate]');
  rateBtn.addEventListener('click', () => {
    rate = rates[(rates.indexOf(rate) + 1) % rates.length];
    if (audio) audio.playbackRate = rate;
    rateBtn.textContent = String(rate).replace('.', ',') + '×';
  });

  const cc = $('[data-cc]');
  const setCc = (on) => {
    root.classList.toggle('no-cc', !on);
    cc.setAttribute('aria-pressed', String(on));
  };
  cc.addEventListener('click', () => setCc(root.classList.contains('no-cc')));

  const mute = $('[data-mute]');
  mute.addEventListener('click', () => {
    if (!audio) return;
    audio.muted = !audio.muted;
    root.classList.toggle('is-muted', audio.muted);
    mute.setAttribute('aria-pressed', String(audio.muted));
    mute.setAttribute('aria-label', audio.muted ? 'Ton ein' : 'Ton aus');
    if (audio.muted) setCc(true); // sound off: make sure the text is on
  });

  root.classList.add('is-ready');
  paint(0);
})();
