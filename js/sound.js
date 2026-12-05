const soundScriptUrl = document.currentScript?.src || new URL("js/sound.js", document.baseURI).href;

document.addEventListener("DOMContentLoaded", () => {
    const soundToggle = document.getElementById("soundToggle");
    const musicToggle = document.getElementById("musicToggle");
    let effectsEnabled = true;
    let musicEnabled = false;
    let audioContext;

    try {
        effectsEnabled = localStorage.getItem("archcode-sound") !== "off";
        musicEnabled = localStorage.getItem("archcode-music") === "on";
    } catch (error) {
        effectsEnabled = true;
        musicEnabled = false;
    }

    const sources = {
        click: "../sounds/ui/button-click.wav",
        navigation: "../sounds/ui/navigation.wav",
        pageOpen: "../sounds/ui/page-open.wav",
        correct: "../sounds/quiz/correct.wav",
        incorrect: "../sounds/quiz/incorrect.wav"
    };

    const effects = Object.fromEntries(Object.entries(sources).map(([name, path]) => {
        const clip = new Audio(new URL(path, soundScriptUrl).href);
        clip.preload = "auto";
        clip.volume = 0.44;
        return [name, clip];
    }));

    const backgroundMusic = new Audio(new URL("../sounds/background/ambient-chernivtsi.mp3", soundScriptUrl).href);
    backgroundMusic.loop = true;
    backgroundMusic.preload = "none";
    backgroundMusic.volume = 0.20;

    function updateSoundToggle() {
        if (!soundToggle) return;
        soundToggle.textContent = effectsEnabled ? "♫" : "♪";
        soundToggle.setAttribute("aria-label", effectsEnabled ? "Вимкнути звукові ефекти" : "Увімкнути звукові ефекти");
        soundToggle.title = effectsEnabled ? "Звукові ефекти увімкнено" : "Звукові ефекти вимкнено";
        soundToggle.classList.toggle("is-muted", !effectsEnabled);
        soundToggle.setAttribute("aria-pressed", String(effectsEnabled));
    }

    function updateMusicToggle() {
        if (!musicToggle) return;
        musicToggle.textContent = musicEnabled ? "♫" : "♪";
        musicToggle.setAttribute("aria-label", musicEnabled ? "Вимкнути фонову музику" : "Увімкнути фонову музику");
        musicToggle.title = musicEnabled ? "Фонова музика увімкнена" : "Увімкнути фонову музику";
        musicToggle.classList.toggle("is-muted", !musicEnabled);
        musicToggle.setAttribute("aria-pressed", String(musicEnabled));
    }

    function fallbackTone(name) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioContext = audioContext || new AudioContextClass();
        if (audioContext.state === "suspended") audioContext.resume();
        const patterns = {
            click: [[920, 0, .055]],
            navigation: [[660, 0, .10], [784, .09, .13]],
            pageOpen: [[587, 0, .14], [784, .10, .22]],
            correct: [[523, 0, .12], [659, .11, .14], [784, .22, .18]],
            incorrect: [[392, 0, .14], [311, .13, .18]]
        };
        (patterns[name] || patterns.click).forEach(([frequency, start, duration]) => {
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            oscillator.type = "sine";
            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(.0001, audioContext.currentTime + start);
            gain.gain.exponentialRampToValueAtTime(.018, audioContext.currentTime + start + .01);
            gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + start + duration);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start(audioContext.currentTime + start);
            oscillator.stop(audioContext.currentTime + start + duration + .02);
        });
    }

    function play(name = "click") {
        if (!effectsEnabled) return;
        const clip = effects[name];
        if (!clip) return;
        clip.currentTime = 0;
        const attempt = clip.play();
        if (attempt && typeof attempt.catch === "function") {
            attempt.catch(() => fallbackTone(name));
        }
    }

    function setMusic(enabled) {
        musicEnabled = enabled;
        try {
            localStorage.setItem("archcode-music", musicEnabled ? "on" : "off");
        } catch (error) {}
        if (musicEnabled) {
            const attempt = backgroundMusic.play();
            if (attempt && typeof attempt.catch === "function") {
                attempt.catch(() => {
                    musicEnabled = false;
                    try { localStorage.setItem("archcode-music", "off"); } catch (error) {}
                    updateMusicToggle();
                });
            }
        } else {
            backgroundMusic.pause();
            backgroundMusic.currentTime = 0;
        }
        updateMusicToggle();
    }

    window.ArchSound = { play, get enabled() { return effectsEnabled; } };

    soundToggle?.addEventListener("click", () => {
        effectsEnabled = !effectsEnabled;
        try { localStorage.setItem("archcode-sound", effectsEnabled ? "on" : "off"); } catch (error) {}
        updateSoundToggle();
        if (effectsEnabled) play("click");
    });

    musicToggle?.addEventListener("click", () => setMusic(!musicEnabled));

    document.getElementById("menuToggle")?.addEventListener("click", () => {
        const navigation = document.getElementById("main-navigation");
        if (navigation?.classList.contains("is-open")) play("pageOpen");
        else play("click");
    });

    document.addEventListener("click", event => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (target.closest("#soundToggle, #musicToggle, #menuToggle")) return;
        const link = target.closest(".main-nav a, .nav__link");
        const button = target.closest("button:not(#soundToggle):not(#musicToggle)");
        if (link) play("navigation");
        else if (button && !button.matches(".quiz-answer")) play("click");
    });

    updateSoundToggle();
    updateMusicToggle();
    if (musicEnabled) {
        const attempt = backgroundMusic.play();
        if (attempt && typeof attempt.catch === "function") {
            attempt.catch(() => {
                musicEnabled = false;
                try { localStorage.setItem("archcode-music", "off"); } catch (error) {}
                updateMusicToggle();
            });
        }
    }
});
