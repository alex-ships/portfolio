(() => {
  const intro = document.getElementById('opening-intro');
  if (!intro) return;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const duration = reducedMotion ? 1800 : 3600;
  const fadeDuration = reducedMotion ? 350 : 550;
  let finished = false;
  let soundStarted = false;
  let soundSkipped = false;
  let audioContext;
  let soundMasterGain;
  let timer;

  if (reducedMotion) intro.classList.add('opening-intro--reduced');

  const handleSoundGesture = () => {
    void startOpeningSound();
  };

  const startOpeningSound = async () => {
    if (soundStarted) return;

    try {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) return;
      audioContext ||= new AudioContextConstructor();
      if (audioContext.state !== 'running') await audioContext.resume();
      if (soundStarted || audioContext.state !== 'running') return;

      soundStarted = true;
      window.removeEventListener('pointerdown', handleSoundGesture);
      window.removeEventListener('keydown', handleSoundGesture);

      const now = audioContext.currentTime;
      const soundLength = duration / 1000;
      const volume = reducedMotion ? 0.022 : 0.038;
      soundMasterGain = audioContext.createGain();
      soundMasterGain.gain.setValueAtTime(1, now);
      soundMasterGain.connect(audioContext.destination);

      const hum = audioContext.createOscillator();
      const humFilter = audioContext.createBiquadFilter();
      const humGain = audioContext.createGain();
      hum.type = 'sine';
      hum.frequency.setValueAtTime(48, now);
      hum.frequency.exponentialRampToValueAtTime(138, now + soundLength * 0.82);
      humFilter.type = 'lowpass';
      humFilter.frequency.setValueAtTime(150, now);
      humFilter.frequency.exponentialRampToValueAtTime(520, now + soundLength * 0.82);
      humGain.gain.setValueAtTime(0.0001, now);
      humGain.gain.exponentialRampToValueAtTime(volume * 0.58, now + soundLength * 0.16);
      humGain.gain.setValueAtTime(volume * 0.58, now + soundLength * 0.72);
      humGain.gain.exponentialRampToValueAtTime(0.0001, now + soundLength);
      hum.connect(humFilter).connect(humGain).connect(soundMasterGain);
      hum.start(now);
      hum.stop(now + soundLength);

      const humOvertone = audioContext.createOscillator();
      const overtoneGain = audioContext.createGain();
      humOvertone.type = 'triangle';
      humOvertone.frequency.setValueAtTime(96, now);
      humOvertone.frequency.exponentialRampToValueAtTime(276, now + soundLength * 0.82);
      overtoneGain.gain.setValueAtTime(0.0001, now);
      overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.1, now + soundLength * 0.2);
      overtoneGain.gain.setValueAtTime(volume * 0.1, now + soundLength * 0.72);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + soundLength);
      humOvertone.connect(overtoneGain).connect(soundMasterGain);
      humOvertone.start(now);
      humOvertone.stop(now + soundLength);

      const blips = [
        { at: 0.16, frequency: 640 },
        { at: 0.34, frequency: 880 },
        { at: 0.52, frequency: 1120 },
        { at: 0.68, frequency: 1380 },
      ];

      for (const blip of blips) {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const startAt = now + soundLength * blip.at;
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(blip.frequency, startAt);
        oscillator.frequency.exponentialRampToValueAtTime(blip.frequency * 1.06, startAt + 0.08);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(volume * 0.34, startAt + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + Math.min(0.13, soundLength * 0.08));
        oscillator.connect(gain).connect(soundMasterGain);
        oscillator.start(startAt);
        oscillator.stop(startAt + 0.14);
      }

      const chimeAt = now + soundLength * 0.76;
      for (const tone of [
        { frequency: 880, level: 0.52 },
        { frequency: 1320, level: 0.21 },
        { frequency: 1760, level: 0.08 },
      ]) {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(tone.frequency, chimeAt);
        gain.gain.setValueAtTime(0.0001, chimeAt);
        gain.gain.exponentialRampToValueAtTime(volume * tone.level, chimeAt + 0.045);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + soundLength);
        oscillator.connect(gain).connect(soundMasterGain);
        oscillator.start(chimeAt);
        oscillator.stop(now + soundLength);
      }

      if (soundSkipped) fadeOutOpeningSound();
    } catch {
      // Audio is optional; a blocked or unavailable context should not affect the intro.
    }
  };

  const fadeOutOpeningSound = () => {
    soundSkipped = true;
    if (!soundStarted || !audioContext || !soundMasterGain) return;

    try {
      const now = audioContext.currentTime;
      soundMasterGain.gain.cancelScheduledValues(now);
      soundMasterGain.gain.setValueAtTime(soundMasterGain.gain.value, now);
      soundMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.22);
    } catch {
      // Audio may have been interrupted by the browser.
    }
  };

  window.addEventListener('pointerdown', handleSoundGesture, { once: true });
  window.addEventListener('keydown', handleSoundGesture, { once: true });
  void startOpeningSound();

  const finish = (wasSkipped = false) => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timer);
    if (wasSkipped) {
      void startOpeningSound();
      fadeOutOpeningSound();
      window.removeEventListener('pointerdown', handleSoundGesture);
      window.removeEventListener('keydown', handleSoundGesture);
    }
    window.removeEventListener('keydown', skipIntro);
    intro.removeEventListener('pointerdown', skipIntro);
    intro.classList.add('is-exiting');
    window.setTimeout(() => {
      intro.remove();
      window.dispatchEvent(new Event('opening-intro-complete'));
    }, fadeDuration);
  };

  const skipIntro = () => finish(true);
  window.addEventListener('keydown', skipIntro);
  intro.addEventListener('pointerdown', skipIntro);
  timer = window.setTimeout(() => finish(), duration);
})();
