(() => {
  const intro = document.getElementById('opening-intro');
  if (!intro) return;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const duration = reducedMotion ? 1800 : 3600;
  const fadeDuration = reducedMotion ? 350 : 550;
  let finished = false;
  let soundStarted = false;
  let soundSkipped = false;
  let speechQueued = false;
  let speechStarted = false;
  let welcomeUtterance;
  let audioContext;
  let soundMasterGain;
  let timer;

  if (reducedMotion) intro.classList.add('opening-intro--reduced');

  const removeGestureListenersIfDone = () => {
    const speechAvailable = window.speechSynthesis && window.SpeechSynthesisUtterance;
    if (soundStarted && (!speechAvailable || speechStarted)) {
      window.removeEventListener('pointerdown', handleSoundGesture);
      window.removeEventListener('keydown', handleSoundGesture);
    }
  };

  const handleSoundGesture = () => {
    void startOpeningSound();
    speakWelcome(true);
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
      removeGestureListenersIfDone();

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

  const speakWelcome = (fromGesture = false) => {
    const speechEngine = window.speechSynthesis;
    const Utterance = window.SpeechSynthesisUtterance;
    if (!speechEngine || !Utterance || speechStarted) return;
    if (speechQueued && !fromGesture) return;

    try {
      if (speechQueued) speechEngine.cancel();
      speechQueued = true;
      const utterance = new Utterance('Welcome to my portfolio website');
      welcomeUtterance = utterance;
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      utterance.pitch = 1.04;
      utterance.volume = reducedMotion ? 0.55 : 0.88;
      const voices = speechEngine.getVoices?.() ?? [];
      const voice =
        voices.find((candidate) => candidate.lang?.toLowerCase().startsWith('en-gb')) ??
        voices.find((candidate) => candidate.lang?.toLowerCase().startsWith('en')) ??
        voices[0];
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (welcomeUtterance !== utterance) return;
        speechStarted = true;
        removeGestureListenersIfDone();
      };
      utterance.onend = () => {
        if (welcomeUtterance !== utterance) return;
        speechQueued = false;
        speechStarted = true;
        removeGestureListenersIfDone();
      };
      utterance.onerror = () => {
        if (welcomeUtterance !== utterance) return;
        speechQueued = false;
      };
      speechEngine.speak(utterance);
    } catch {
      speechQueued = false;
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
  if (typeof window.speechSynthesis?.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      if (!speechStarted && window.speechSynthesis.getVoices().length) speakWelcome(true);
    });
  }
  void startOpeningSound();
  speakWelcome();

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

  const skipIntro = (event) => {
    if (event.type === 'pointerdown') speakWelcome(true);
    finish(true);
  };
  window.addEventListener('keydown', skipIntro);
  intro.addEventListener('pointerdown', skipIntro);
  timer = window.setTimeout(() => finish(), duration);
})();
