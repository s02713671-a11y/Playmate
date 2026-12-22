
/* =========================================
   PLAYMATE 1.0
   APP CONTROLLER
   LOADING + LANDSCAPE + SETTINGS
   HINDI / ENGLISH
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. TRANSLATIONS
    // =====================================

    const translations = {

        en: {
            homeBadge: "TWO PLAYERS · ONE PHONE",
            homeTitle1: "Play Together.",
            homeTitle2: "Have More Fun.",
            homeDescription: "Bring your people together with fun games on one phone.",
            homePlayBtn: "Let's Play",
            homeFootnote: "No account needed · Just pass and play",
            footerTagline: "Made for playing together",

            playerOne: "Player 1",
            playerTwo: "Player 2",

            setupEyebrow: "LET'S GET STARTED",
            setupTitle: "Who's Playing?",
            playerOneLabel: "PLAYER 1",
            playerTwoLabel: "PLAYER 2",
            chooseColor: "Choose your color",
            continueBtn: "Continue",

            gameSetupEyebrow: "ONE LAST THING",
            gameSetupTitle: "Game Setup",
            gridSizeTitle: "Grid Size",
            gridSizeDescription: "Choose how big your board will be.",
            timerTitle: "Game Timer",
            timerDescription: "Keep track of your playing time.",
            startGameBtn: "Start Game",

            pauseBtn: "Pause Game",
            settingsTitle: "Settings",
            quitBtn: "Quit Game",

            gamePausedEyebrow: "TAKE YOUR TIME",
            gamePausedTitle: "Game Paused",
            gamePausedDescription: "Your game is waiting for you.",
            resumeBtn: "Resume Game",

            gameOverEyebrow: "GAME COMPLETED",
            playAgainBtn: "Play Again",
            backHomeBtn: "Back to Home",
            drawTitle: "It's a Draw!",
            drawSubtitle: "Both players played really well.",
            winnerSubtitle: "Great game! Well played.",

            settingsEyebrow: "MAKE IT YOURS",
            audioSettingsTitle: "Audio & Feedback",
            soundTitle: "Sound Effects",
            soundDescription: "Game sounds and feedback",
            musicTitle: "Background Music",
            musicDescription: "Music while playing",
            vibrationTitle: "Vibration",
            vibrationDescription: "Touch feedback on supported devices",
            generalSettingsTitle: "General",
            languageTitle: "Language",
            languageDescription: "Choose your preferred language",
            howToPlayTitle: "How to Play",
            howToPlayDescription: "Learn the game rules",

            tutorialEyebrow: "QUICK GUIDE",
            tutorialTitle1: "Connect the Dots",
            tutorialText1: "Take turns drawing one line between two neighbouring dots.",
            tutorialTitle2: "Complete a Box",
            tutorialText2: "Draw the fourth side of a box to claim it.",
            tutorialTitle3: "Play Again",
            tutorialText3: "Complete a box and you get another turn.",
            tutorialTitle4: "Win the Game",
            tutorialText4: "The player with the most boxes at the end wins.",
            tutorialPrevious: "Back",
            tutorialNext: "Next",
            tutorialFinish: "Got It!",

            orientationEyebrow: "READY TO PLAY?",
            orientationTitle: "Rotate Your Phone",
            orientationDescription: "Turn your phone horizontally to enjoy the game.",
            orientationHint: "LANDSCAPE MODE",

            loadingStatus: "Getting things ready...",

            popupCancel: "Cancel",
            popupConfirm: "Confirm",
            sameColorTitle: "Choose Different Colors",
            sameColorMessage: "Both players cannot use the same color.",
            quitTitle: "Quit this game?",
            quitMessage: "Your current game progress will be lost.",
            quitConfirm: "Yes, Quit",
            quitCancelled: "Continue Playing",

            turnText: "{name}'s Turn",
            playerWins: "{name} Wins!",
            extraTurn: "Extra Turn!",

            soundOn: "Sound On",
            soundOff: "Sound Off"
        },


        hi: {
            homeBadge: "दो खिलाड़ी · एक फोन",
            homeTitle1: "साथ खेलो।",
            homeTitle2: "ज्यादा मज़े करो।",
            homeDescription: "एक ही फोन पर मज़ेदार गेम खेलो और अपनों के साथ समय बिताओ।",
            homePlayBtn: "चलो खेलें",
            homeFootnote: "लॉगिन की जरूरत नहीं · बस फोन पास करो",
            footerTagline: "साथ खेलने के लिए बनाया गया",

            playerOne: "खिलाड़ी 1",
            playerTwo: "खिलाड़ी 2",

            setupEyebrow: "शुरू करते हैं",
            setupTitle: "कौन खेल रहा है?",
            playerOneLabel: "खिलाड़ी 1",
            playerTwoLabel: "खिलाड़ी 2",
            chooseColor: "अपना रंग चुनें",
            continueBtn: "आगे बढ़ें",

            gameSetupEyebrow: "बस एक आखिरी चीज़",
            gameSetupTitle: "गेम सेटअप",
            gridSizeTitle: "ग्रिड का आकार",
            gridSizeDescription: "अपना बोर्ड कितना बड़ा रखना है, चुनें।",
            timerTitle: "गेम टाइमर",
            timerDescription: "खेलने का समय देखें।",
            startGameBtn: "गेम शुरू करें",

            pauseBtn: "गेम रोकें",
            settingsTitle: "सेटिंग्स",
            quitBtn: "गेम छोड़ें",

            gamePausedEyebrow: "आराम से खेलें",
            gamePausedTitle: "गेम रुका हुआ है",
            gamePausedDescription: "आपका गेम आपका इंतज़ार कर रहा है।",
            resumeBtn: "गेम फिर शुरू करें",

            gameOverEyebrow: "गेम पूरा हुआ",
            playAgainBtn: "फिर से खेलें",
            backHomeBtn: "होम पर जाएँ",
            drawTitle: "मैच बराबर रहा!",
            drawSubtitle: "दोनों खिलाड़ियों ने अच्छा खेला।",
            winnerSubtitle: "बहुत बढ़िया! शानदार खेल।",

            settingsEyebrow: "अपनी पसंद के अनुसार",
            audioSettingsTitle: "आवाज़ और फीडबैक",
            soundTitle: "साउंड इफेक्ट्स",
            soundDescription: "गेम की आवाज़ें और फीडबैक",
            musicTitle: "बैकग्राउंड म्यूजिक",
            musicDescription: "खेलते समय म्यूजिक",
            vibrationTitle: "वाइब्रेशन",
            vibrationDescription: "सपोर्ट करने वाले डिवाइस पर टच फीडबैक",
            generalSettingsTitle: "सामान्य",
            languageTitle: "भाषा",
            languageDescription: "अपनी पसंद की भाषा चुनें",
            howToPlayTitle: "कैसे खेलें",
            howToPlayDescription: "गेम के नियम जानें",

            tutorialEyebrow: "छोटी सी गाइड",
            tutorialTitle1: "डॉट्स को जोड़ें",
            tutorialText1: "बारी-बारी से पास-पास के दो डॉट्स के बीच एक लाइन बनाएं।",
            tutorialTitle2: "बॉक्स पूरा करें",
            tutorialText2: "बॉक्स की चौथी लाइन बनाकर उसे अपने नाम करें।",
            tutorialTitle3: "एक और मौका",
            tutorialText3: "बॉक्स पूरा करने पर आपको एक और चाल मिलती है।",
            tutorialTitle4: "गेम जीतें",
            tutorialText4: "अंत में सबसे ज्यादा बॉक्स बनाने वाला खिलाड़ी जीतता है।",
            tutorialPrevious: "पीछे",
            tutorialNext: "आगे",
            tutorialFinish: "समझ गया!",

            orientationEyebrow: "खेलने के लिए तैयार?",
            orientationTitle: "फोन को आड़ा करें",
            orientationDescription: "गेम का बेहतर अनुभव लेने के लिए फोन को हॉरिजॉन्टल करें।",
            orientationHint: "लैंडस्केप मोड",

            loadingStatus: "तैयारी हो रही है...",

            popupCancel: "रद्द करें",
            popupConfirm: "पुष्टि करें",
            sameColorTitle: "अलग-अलग रंग चुनें",
            sameColorMessage: "दोनों खिलाड़ी एक ही रंग नहीं चुन सकते।",
            quitTitle: "गेम छोड़ना चाहते हैं?",
            quitMessage: "आपका मौजूदा गेम आगे जारी नहीं रहेगा।",
            quitConfirm: "हाँ, छोड़ें",
            quitCancelled: "खेल जारी रखें",

            turnText: "{name} की बारी",
            playerWins: "{name} जीत गया!",
            extraTurn: "एक और चाल!",

            soundOn: "आवाज़ चालू",
            soundOff: "आवाज़ बंद"
        }

    };


    // =====================================
    // 2. SCREEN REFERENCES
    // =====================================

    const screens = {
        home: document.getElementById("homeScreen"),
        players: document.getElementById("setupScreen"),
        gameSetup: document.getElementById("gameSetupScreen"),
        game: document.getElementById("gameScreen"),
        settings: document.getElementById("settingsScreen"),
        result: document.getElementById("resultScreen")
    };

    const loadingScreen = document.getElementById("loadingScreen");
    const orientationOverlay = document.getElementById("orientationOverlay");

    let currentScreen = "home";
    let previousScreen = "home";
    let settingsReturnScreen = "home";
    let settingsWasPaused = false;

    let tutorialIndex = 0;
    let popupCallback = null;
    let popupCancelCallback = null;


    // =====================================
    // 3. APP STATE
    // =====================================

    const savedSettings = (() => {
        try {
            return JSON.parse(localStorage.getItem("playmateSettings")) || {};
        } catch (error) {
            return {};
        }
    })();

    const settings = {
        gridSize: 5,
        timerEnabled: false,

        soundEnabled: savedSettings.soundEnabled !== false,
        musicEnabled: savedSettings.musicEnabled !== false,
        vibrationEnabled: savedSettings.vibrationEnabled !== false,

        language: savedSettings.language === "hi" ? "hi" : "en"
    };


    const players = [
        {
            name: "Player 1",
            color: "#6558DF"
        },
        {
            name: "Player 2",
            color: "#E69A48"
        }
    ];


    window.playmateState = {
    players: players,
    settings: settings,
    mode: "twoPlayers",
    difficulty: "easy"
    };


    // =====================================
    // 4. COMMON HELPERS
    // =====================================

    function getElement(id) {
        return document.getElementById(id);
    }


    function on(id, eventName, callback) {
        const element = getElement(id);

        if (element) {
            element.addEventListener(eventName, callback);
        }
    }


    function getText(key) {
        const language = translations[settings.language];
        return language[key] || translations.en[key] || key;
    }


    function translate(key, replacements = {}) {
        let value = getText(key);

        Object.keys(replacements).forEach(keyName => {
            value = value.replace(
                `{${keyName}}`,
                replacements[keyName]
            );
        });

        return value;
    }


    window.playmateTranslate = translate;


    // =====================================
    // 5. LANGUAGE SYSTEM
    // =====================================

    function applyLanguage() {

        document.documentElement.lang = settings.language;

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.getAttribute("data-i18n");

            if (key) {
                element.textContent = getText(key);
            }

        });

        updateTurnText();

        updateResultLanguage();

        updatePopupLanguage();

        updateTutorialLanguage();

        const languageSelect = getElement("languageSelect");

        if (languageSelect) {
            languageSelect.value = settings.language;
        }
    }


    function updateTurnText() {

        if (
            typeof window.playmateUpdateTurn === "function"
        ) {
            window.playmateUpdateTurn();
        }
    }


    function languageTurnText(playerNumber, playerName) {

        if (settings.language === "hi") {
            return translate("turnText", {
                name: playerName
            });
        }

        return translate("turnText", {
            name: playerName
        });
    }


    window.playmateTurnText = languageTurnText;
    window.playmateApplyLanguage = applyLanguage;


    function updateResultLanguage() {

        const resultTitle = getElement("resultTitle");
        const resultSubtitle = getElement("resultSubtitle");

        if (!resultTitle || !resultSubtitle) {
            return;
        }

        if (window.playmateGameResult) {

            const result = window.playmateGameResult;

            if (result.winner === 0) {
                resultTitle.textContent = getText("drawTitle");
                resultSubtitle.textContent = getText("drawSubtitle");
            } else {
                resultTitle.textContent = translate("playerWins", {
                    name: result.winnerName
                });

                resultSubtitle.textContent = getText("winnerSubtitle");
            }
        }
    }


    // =====================================
    // 6. SETTINGS STORAGE
    // =====================================

    function saveSettings() {

        try {
            localStorage.setItem(
                "playmateSettings",
                JSON.stringify({
                    soundEnabled: settings.soundEnabled,
                    musicEnabled: settings.musicEnabled,
                    vibrationEnabled: settings.vibrationEnabled,
                    language: settings.language
                })
            );
        } catch (error) {
            console.warn("Settings could not be saved.", error);
        }
    }


    function syncSettingsControls() {

        const sound = getElement("soundToggle");
        const music = getElement("musicToggle");
        const vibration = getElement("vibrationToggle");
        const language = getElement("languageSelect");
        const timer = getElement("timerToggle");

        if (sound) sound.checked = settings.soundEnabled;
        if (music) music.checked = settings.musicEnabled;
        if (vibration) vibration.checked = settings.vibrationEnabled;
        if (language) language.value = settings.language;
        if (timer) timer.checked = settings.timerEnabled;
    }


    // =====================================
    // 7. SCREEN NAVIGATION
    // =====================================

    function showScreen(name) {

    if (!screens[name]) {
        return;
    }

    Object.keys(screens).forEach(screenName => {

        const screen = screens[screenName];

        if (screen) {
            screen.hidden = screenName !== name;
        }

    });

    currentScreen = name;

    // =====================================
    // SCREEN ORIENTATION CONTROL
    // =====================================

    if (name === "home") {

        document.body.classList.remove("game-active");

        hideOrientationPrompt();

        window.playmateOrientation?.portrait();

    } else if (name === "settings") {

        if (
            settingsReturnScreen === "game" ||
            settingsReturnScreen === "result"
        ) {

            window.playmateOrientation?.landscape();

        } else {

            window.playmateOrientation?.portrait();

        }

    } else if (
        name === "players" ||
        name === "gameSetup" ||
        name === "game" ||
        name === "result"
    ) {

        window.playmateOrientation?.landscape();

    }

    // =====================================
    // GAME ACTIVE STATE
    // =====================================

    if (name === "game" || name === "result") {

        document.body.classList.add("game-active");

    }

    // =====================================
    // CLOSE GAME MENU
    // =====================================

    if (name !== "game") {

        const menu = getElement("gameMenu");

        if (menu) {
            menu.hidden = true;
        }

    }

    // =====================================
    // ORIENTATION PROMPT
    // =====================================

    if (name !== "game") {

        hideOrientationPrompt();

    } else {

        updateOrientationPrompt();

    }

    }


    window.playmateShowHome = function () {

        if (typeof window.stopDotsBoxesGame === "function") {
            window.stopDotsBoxesGame();
        }

        stopMusic();

        hidePauseOverlay();
        hideGameMenu();

        showScreen("home");
    };


    // =====================================
    // 8. LOADING SCREEN
    // =====================================

    function finishLoading() {

        if (!loadingScreen) {
            return;
        }

        loadingScreen.classList.add("loading-hidden");

        setTimeout(() => {
            loadingScreen.hidden = true;
        }, 450);
    }


    function startLoadingAnimation() {

        const status = getElement("loadingStatus");

        if (status) {
            status.textContent = getText("loadingStatus");
        }

        // Keep loading short and lightweight.
        window.setTimeout(finishLoading, 900);
    }


    // =====================================
    // 9. LANDSCAPE ORIENTATION
    // =====================================

    function isLandscape() {

        return window.matchMedia &&
            window.matchMedia("(orientation: landscape)").matches;
    }


    function updateOrientationPrompt() {

        if (!orientationOverlay) {
            return;
        }

        // Only show the prompt when the actual game screen is active.
        if (currentScreen !== "game") {
            hideOrientationPrompt();
            return;
        }

        if (isLandscape()) {
            hideOrientationPrompt();
        } else {
            orientationOverlay.hidden = false;
            document.body.classList.add("orientation-required");
        }
    }


    function hideOrientationPrompt() {

        if (orientationOverlay) {
            orientationOverlay.hidden = true;
        }

        document.body.classList.remove("orientation-required");
    }


    window.addEventListener("orientationchange", () => {
        updateOrientationPrompt();
    });


    window.addEventListener("resize", () => {

        if (currentScreen === "game") {
            updateOrientationPrompt();
        }

    });


    // =====================================
    // 10. AUDIO SYSTEM
    // =====================================

    let audioContext = null;
    let musicInterval = null;
    let musicPlaying = false;
    let musicStep = 0;

    const musicNotes = [
        261.63,
        329.63,
        392.00,
        329.63,
        293.66,
        349.23,
        440.00,
        349.23
    ];


    function getAudioContext() {

        if (!settings.soundEnabled && !settings.musicEnabled) {
            return null;
        }

        if (!audioContext) {

            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                return null;
            }

            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume().catch(() => {});
        }

        return audioContext;
    }


    function playTone(frequency, duration, volume, type) {

        if (!settings.soundEnabled) {
            return;
        }

        const context = getAudioContext();

        if (!context) {
            return;
        }

        try {

            const oscillator = context.createOscillator();
            const gain = context.createGain();

            oscillator.type = type || "sine";
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(
                volume || 0.04,
                context.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                context.currentTime + duration
            );

            oscillator.connect(gain);
            gain.connect(context.destination);

            oscillator.start();
            oscillator.stop(context.currentTime + duration);

        } catch (error) {
            console.warn("Audio playback failed.", error);
        }
    }


    function vibrate(pattern) {

        if (!settings.vibrationEnabled) {
            return;
        }

        if ("vibrate" in navigator) {
            navigator.vibrate(pattern);
        }
    }


    function stopMusic() {

        if (musicInterval) {
            clearInterval(musicInterval);
            musicInterval = null;
        }

        musicPlaying = false;
    }


    function startMusic() {

        if (!settings.musicEnabled || musicPlaying) {
            return;
        }

        const context = getAudioContext();

        if (!context) {
            return;
        }

        musicPlaying = true;

        musicInterval = setInterval(() => {

            if (!musicPlaying || !settings.musicEnabled) {
                stopMusic();
                return;
            }

            const frequency = musicNotes[
                musicStep % musicNotes.length
            ];

            musicStep++;

            try {

                const oscillator = context.createOscillator();
                const gain = context.createGain();

                oscillator.type = "sine";
                oscillator.frequency.value = frequency;

                gain.gain.setValueAtTime(0.0001, context.currentTime);

                gain.gain.linearRampToValueAtTime(
                    0.012,
                    context.currentTime + 0.08
                );

                gain.gain.linearRampToValueAtTime(
                    0.0001,
                    context.currentTime + 0.45
                );

                oscillator.connect(gain);
                gain.connect(context.destination);

                oscillator.start();
                oscillator.stop(context.currentTime + 0.48);

            } catch (error) {
                stopMusic();
            }

        }, 500);
    }


    window.playmateMusic = {
        start: startMusic,
        stop: stopMusic
    };


    window.playmateAudio = {

        line: function () {
            playTone(420, 0.09, 0.035, "sine");
            vibrate(15);
        },

        box: function () {
            playTone(620, 0.13, 0.05, "triangle");
            vibrate(35);
        },

        winner: function () {
            playTone(523.25, 0.18, 0.05, "triangle");

            setTimeout(() => {
                playTone(659.25, 0.18, 0.05, "triangle");
            }, 150);

            setTimeout(() => {
                playTone(783.99, 0.28, 0.05, "triangle");
            }, 300);

            vibrate([50, 50, 100]);
        }

    };


    // =====================================
    // 11. CUSTOM POPUP SYSTEM
    // =====================================

    function showPopup(options = {}) {

        const overlay = getElement("customPopup");
        const title = getElement("popupTitle");
        const message = getElement("popupMessage");
        const icon = getElement("popupIcon");
        const confirmButton = getElement("popupConfirmBtn");
        const cancelButton = getElement("popupCancelBtn");
        const card = getElement("popupCard");

        if (!overlay) {
            return;
        }

        if (title) {
            title.textContent = options.title || getText("popupConfirm");
        }

        if (message) {
            message.textContent = options.message || "";
        }

        if (icon) {
            icon.textContent = options.icon || "!";
        }

        if (confirmButton) {
            confirmButton.textContent =
                options.confirmText || getText("popupConfirm");
        }

        if (cancelButton) {
            cancelButton.textContent =
                options.cancelText || getText("popupCancel");

            cancelButton.hidden = options.showCancel === false;
        }

        if (card) {
            card.classList.remove("popup-danger", "popup-success");

            if (options.type === "danger") {
                card.classList.add("popup-danger");
            }

            if (options.type === "success") {
                card.classList.add("popup-success");
            }
        }

        popupCallback = options.onConfirm || null;
        popupCancelCallback = options.onCancel || null;

        overlay.hidden = false;
    }


    function closePopup() {

        const overlay = getElement("customPopup");

        if (overlay) {
            overlay.hidden = true;
        }

        popupCallback = null;
        popupCancelCallback = null;
    }


    function updatePopupLanguage() {

        const cancel = getElement("popupCancelBtn");
        const confirm = getElement("popupConfirmBtn");

        if (cancel && !cancel.hidden) {
            cancel.textContent = getText("popupCancel");
        }

        if (confirm) {
            confirm.textContent = getText("popupConfirm");
        }
    }


    on("popupConfirmBtn", "click", () => {

        const callback = popupCallback;

        closePopup();

        if (callback) {
            callback();
        }

    });


    on("popupCancelBtn", "click", () => {

        const callback = popupCancelCallback;

        closePopup();

        if (callback) {
            callback();
        }

    });


    on("customPopup", "click", event => {

        if (event.target === getElement("customPopup")) {
            closePopup();
        }

    });


    window.playmatePopup = showPopup;


    // =====================================
    // 12. PLAYER SETUP
    // =====================================

    function setupPlayerColors(containerId, playerIndex) {

        const container = getElement(containerId);

        if (!container) {
            return;
        }

        container.querySelectorAll(".color-option").forEach(button => {

            button.addEventListener("click", () => {

                container.querySelectorAll(".color-option").forEach(option => {
                    option.classList.remove("active");
                    option.setAttribute("aria-pressed", "false");
                });

                button.classList.add("active");
                button.setAttribute("aria-pressed", "true");

                const color = button.dataset.color;

                players[playerIndex].color = color;

                const preview = container
                    .closest(".player-setup-card")
                    .querySelector(".player-color-preview");

                if (preview) {
                    preview.style.backgroundColor = color;
                }

            });

        });
    }


    function readPlayerSetup() {

    const name1 = getElement("player1Name");
    const name2 = getElement("player2Name");

    players[0].name = name1 && name1.value.trim()
        ? name1.value.trim()
        : getText("playerOne");

    if (window.playmateState.mode === "dotty") {

        players[1].name = "DOTTY";

        // DOTTY automatically gets a different color.
        players[1].color =
            players[0].color === "#E69A48"
                ? "#6558DF"
                : "#E69A48";

    } else {

        players[1].name = name2 && name2.value.trim()
            ? name2.value.trim()
            : getText("playerTwo");

    }

    }


    function continueToGameSetup() {

        readPlayerSetup();

        if (players[0].color === players[1].color) {

            showPopup({
                title: getText("sameColorTitle"),
                message: getText("sameColorMessage"),
                icon: "!",
                type: "danger",
                showCancel: false
            });

            return;
        }

        showScreen("gameSetup");
    }


    setupPlayerColors("player1Colors", 0);
    setupPlayerColors("player2Colors", 1);

   // =====================================
// DOTTY MODE SELECTION
// =====================================

const modeOptions = getElement("modeOptions");
const dottyDifficulty = getElement("dottyDifficulty");

if (modeOptions) {

    modeOptions.querySelectorAll(".mode-option").forEach(button => {

        button.addEventListener("click", () => {

            modeOptions.querySelectorAll(".mode-option").forEach(option => {
                option.classList.remove("active");
            });

            button.classList.add("active");

            window.playmateState.mode = button.dataset.mode;

            if (dottyDifficulty) {
                dottyDifficulty.hidden =
                    window.playmateState.mode !== "dotty";
            }

        });

    });

}


const difficultyOptions = getElement("difficultyOptions");

if (difficultyOptions) {

    difficultyOptions.querySelectorAll(".difficulty-option").forEach(button => {

        button.addEventListener("click", () => {

            difficultyOptions.querySelectorAll(".difficulty-option").forEach(option => {
                option.classList.remove("active");
            });

            button.classList.add("active");

            window.playmateState.difficulty =
                button.dataset.difficulty;

        });

    });

}

    // =====================================
    // 13. GRID SIZE SETUP
    // =====================================

    const gridOptions = getElement("gridOptions");

    if (gridOptions) {

        gridOptions.querySelectorAll(".grid-option").forEach(button => {

            button.addEventListener("click", () => {

                gridOptions.querySelectorAll(".grid-option").forEach(option => {
                    option.classList.remove("active");
                });

                button.classList.add("active");

                settings.gridSize = Number(button.dataset.size);

                const selected = getElement("selectedGridSize");

                if (selected) {
                    selected.textContent =
                        settings.gridSize + " × " + settings.gridSize;
                }

            });

        });

    }


    on("timerToggle", "change", event => {
        settings.timerEnabled = event.target.checked;
    });


    // =====================================
    // 14. GAME START
    // =====================================

    function startGame() {

        readPlayerSetup();

        const startButton = getElement("startGameBtn");

        if (startButton) {
            startButton.disabled = true;
        }

        showScreen("game");

        if (typeof window.startDotsBoxesGame === "function") {

            try {

                window.startDotsBoxesGame();

                // Music starts only from this user action.
                startMusic();

            } catch (error) {

                console.error("Could not start PLAYMATE game:", error);

                showScreen("gameSetup");

                showPopup({
                    title: "Game could not start",
                    message: "Please try again.",
                    icon: "!",
                    type: "danger",
                    showCancel: false
                });

            }

        } else {

            console.error("Game engine not found.");

            showScreen("gameSetup");

        }

        if (startButton) {
            startButton.disabled = false;
        }

        updateOrientationPrompt();
    }


    // =====================================
    // 15. GAME MENU
    // =====================================

    function hideGameMenu() {

        const menu = getElement("gameMenu");

        if (menu) {
            menu.hidden = true;
        }
    }


    function showGameMenu() {

        const menu = getElement("gameMenu");

        if (menu) {
            menu.hidden = false;
        }
    }


    function hidePauseOverlay() {

        const overlay = getElement("pauseOverlay");

        if (overlay) {
            overlay.hidden = true;
        }
    }


    function pauseGame() {

        if (typeof window.pauseDotsBoxesGame === "function") {
            window.pauseDotsBoxesGame();
        }

        stopMusic();

        hideGameMenu();

        const overlay = getElement("pauseOverlay");

        if (overlay) {
            overlay.hidden = false;
        }
    }


    function resumeGame() {

        hidePauseOverlay();

        if (typeof window.resumeDotsBoxesGame === "function") {
            window.resumeDotsBoxesGame();
        }

        startMusic();
    }


    function quitGame() {

        showPopup({

            title: getText("quitTitle"),
            message: getText("quitMessage"),
            icon: "↩",
            type: "danger",

            confirmText: getText("quitConfirm"),
            cancelText: getText("quitCancelled"),

            onConfirm: () => {

                if (typeof window.stopDotsBoxesGame === "function") {
                    window.stopDotsBoxesGame();
                }

                stopMusic();

                hidePauseOverlay();
                hideGameMenu();

                showScreen("home");

            }

        });
    }


    // =====================================
    // 16. SETTINGS SCREEN
    // =====================================

    function openSettings() {

        settingsReturnScreen = currentScreen;

        settingsWasPaused = Boolean(window.playmateGamePaused);

        if (currentScreen === "game") {

            if (!settingsWasPaused) {

                if (typeof window.pauseDotsBoxesGame === "function") {
                    window.pauseDotsBoxesGame();
                }

                stopMusic();
            }

            hideGameMenu();
            hidePauseOverlay();
        }

        syncSettingsControls();

        showScreen("settings");
    }


    function closeSettings() {

        showScreen(settingsReturnScreen);

        if (
            settingsReturnScreen === "game" &&
            !settingsWasPaused
        ) {

            if (typeof window.resumeDotsBoxesGame === "function") {
                window.resumeDotsBoxesGame();
            }

            startMusic();

        }

        settingsWasPaused = false;
    }


    // =====================================
    // 17. SETTINGS TOGGLES
    // =====================================

    on("soundToggle", "change", event => {

        settings.soundEnabled = event.target.checked;

        saveSettings();

        if (settings.soundEnabled) {
            playTone(520, 0.12, 0.04, "sine");
        }

    });


    on("musicToggle", "change", event => {

        settings.musicEnabled = event.target.checked;

        saveSettings();

        if (
            settings.musicEnabled &&
            currentScreen === "game" &&
            !window.playmateGamePaused
        ) {
            startMusic();
        } else {
            stopMusic();
        }

    });


    on("vibrationToggle", "change", event => {

        settings.vibrationEnabled = event.target.checked;

        saveSettings();

        vibrate(20);

    });


    on("languageSelect", "change", event => {

        settings.language = event.target.value === "hi" ? "hi" : "en";

        saveSettings();

        applyLanguage();

    });


    // =====================================
    // 18. TUTORIAL SYSTEM
    // =====================================

    const tutorialSlides = document.querySelectorAll(".tutorial-slide");
    const tutorialProgress = getElement("tutorialProgress");

    function updateTutorial() {

        tutorialSlides.forEach((slide, index) => {
            slide.classList.toggle("active", index === tutorialIndex);
        });

        if (tutorialProgress) {

            tutorialProgress.querySelectorAll("span").forEach((dot, index) => {
                dot.classList.toggle("active", index <= tutorialIndex);
            });

        }

        const stepCount = getElement("tutorialStepCount");

        if (stepCount) {
            stepCount.textContent = (tutorialIndex + 1) + " / " + tutorialSlides.length;
        }

        const previousButton = getElement("tutorialPrevBtn");
        const nextButton = getElement("tutorialNextBtn");

        if (previousButton) {
            previousButton.disabled = tutorialIndex === 0;
        }

        if (nextButton) {

            const label = nextButton.querySelector("[data-i18n]");

            if (label) {
                label.textContent =
                    tutorialIndex === tutorialSlides.length - 1
                        ? getText("tutorialFinish")
                        : getText("tutorialNext");
            }

        }
    }


    function updateTutorialLanguage() {

        if (!getElement("tutorialOverlay")) {
            return;
        }

        updateTutorial();
    }


    function openTutorial() {

        tutorialIndex = 0;

        const overlay = getElement("tutorialOverlay");

        if (overlay) {
            overlay.hidden = false;
        }

        updateTutorial();
    }


    function closeTutorial() {

        const overlay = getElement("tutorialOverlay");

        if (overlay) {
            overlay.hidden = true;
        }

    }


    on("tutorialNextBtn", "click", () => {

        if (tutorialIndex < tutorialSlides.length - 1) {
            tutorialIndex++;
            updateTutorial();
        } else {
            closeTutorial();
        }

    });


    on("tutorialPrevBtn", "click", () => {

        if (tutorialIndex > 0) {
            tutorialIndex--;
            updateTutorial();
        }

    });


    on("closeTutorialBtn", "click", closeTutorial);


    on("tutorialOverlay", "click", event => {

        if (event.target === getElement("tutorialOverlay")) {
            closeTutorial();
        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeTutorial();
            closePopup();
        }

    });


    // =====================================
    // 19. BUTTON EVENTS
    // =====================================

    on("homePlayBtn", "click", () => {
        showScreen("players");
    });


    on("homeSettingsBtn", "click", openSettings);


    on("setupBackBtn", "click", () => {
        showScreen("home");
    });


    on("playersContinueBtn", "click", continueToGameSetup);


    on("gameSetupBackBtn", "click", () => {
        showScreen("players");
    });


    on("startGameBtn", "click", startGame);


    on("gameMenuBtn", "click", () => {

        const menu = getElement("gameMenu");

        if (!menu) {
            return;
        }

        menu.hidden = !menu.hidden;

    });


    on("pauseGameBtn", "click", pauseGame);


    on("resumeGameBtn", "click", resumeGame);


    on("pauseQuitBtn", "click", quitGame);


    on("quitGameBtn", "click", quitGame);


    on("gameSettingsBtn", "click", openSettings);


    on("settingsBackBtn", "click", closeSettings);


    on("openTutorialBtn", "click", openTutorial);


    on("playAgainBtn", "click", () => {

        showScreen("game");

        if (typeof window.startDotsBoxesGame === "function") {

            window.startDotsBoxesGame();

            startMusic();

        }

        updateOrientationPrompt();

    });


    on("resultHomeBtn", "click", () => {

        if (typeof window.stopDotsBoxesGame === "function") {
            window.stopDotsBoxesGame();
        }

        stopMusic();

        showScreen("home");

    });


    // =====================================
    // 20. GAME STATE EVENTS
    // =====================================

    window.addEventListener("playmate:game-ended", () => {

        stopMusic();

        showScreen("result");

        updateResultLanguage();

    });


    // =====================================
    // 21. INITIALIZE APP
    // =====================================

    function initializeApp() {

        document.body.classList.remove("game-active");
        document.body.classList.remove("orientation-required");

        syncSettingsControls();

        applyLanguage();

        showScreen("home");

        startLoadingAnimation();

        console.log("PLAYMATE 1.0 initialized.");

    }


    initializeApp();


});
