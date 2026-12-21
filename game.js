
/* =========================================
   PLAYMATE 1.0
   DOTS AND BOXES GAME ENGINE

   FEATURES:
   - 4x4 to 10x10 grid
   - Two player gameplay
   - Box completion
   - Extra turns
   - Score tracking
   - Timer
   - Pause / Resume
   - Winner / Draw
   - SVG responsive board
========================================= */

(() => {

    "use strict";


    // =====================================
    // 1. CONSTANTS
    // =====================================

    const SVG_NS = "http://www.w3.org/2000/svg";

    const DOT_SPACING = 100;
    const BOARD_PADDING = 30;

    const DOT_RADIUS = 7;
    const LINE_WIDTH = 9;
    const HIT_WIDTH = 26;


    // =====================================
    // 2. GAME STATE
    // =====================================

    const game = {

        size: 5,

        currentPlayer: 1,

        scores: [0, 0],

        horizontalEdges: [],
        verticalEdges: [],
        boxes: [],

        paused: false,
        finished: false,

        seconds: 0,
        timerInterval: null,

        totalBoxes: 0,
        claimedBoxes: 0,

        svg: null

    };


    // =====================================
    // 3. HELPERS
    // =====================================

    function getElement(id) {
        return document.getElementById(id);
    }


    function getPlayers() {

        const state = window.playmateState;

        if (!state || !Array.isArray(state.players)) {
            return [
                { name: "Player 1", color: "#6558DF" },
                { name: "Player 2", color: "#E69A48" }
            ];
        }

        return state.players;
    }


    function getPlayer(index) {

        const players = getPlayers();

        return players[index] || {
            name: "Player " + (index + 1),
            color: index === 0 ? "#6558DF" : "#E69A48"
        };
    }


    function getCurrentPlayer() {
        return getPlayer(game.currentPlayer - 1);
    }


    function getAudio() {
        return window.playmateAudio || null;
    }


    function playAudio(type) {

        const audio = getAudio();

        if (audio && typeof audio[type] === "function") {
            audio[type]();
        }

    }


    function stopMusic() {

        if (
            window.playmateMusic &&
            typeof window.playmateMusic.stop === "function"
        ) {
            window.playmateMusic.stop();
        }

    }


    function createSVGElement(tag, attributes = {}) {

        const element = document.createElementNS(SVG_NS, tag);

        Object.keys(attributes).forEach(attribute => {
            element.setAttribute(attribute, attributes[attribute]);
        });

        return element;
    }


    function formatTime(seconds) {

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remainingSeconds).padStart(2, "0")
        );

    }


    // =====================================
    // 4. INITIALIZE GAME
    // =====================================

    function startDotsBoxesGame() {

        stopTimer();
        stopMusic();

        const settings = window.playmateState
            ? window.playmateState.settings
            : {};

        game.size = Math.max(
            4,
            Math.min(10, Number(settings.gridSize) || 5)
        );

        game.currentPlayer = 1;

        game.scores = [0, 0];

        game.paused = false;
        game.finished = false;

        game.seconds = 0;

        game.totalBoxes = game.size * game.size;
        game.claimedBoxes = 0;

        game.horizontalEdges = [];
        game.verticalEdges = [];
        game.boxes = [];


        // Horizontal edges:
        // (size + 1) rows, each with size edges.

        for (let row = 0; row <= game.size; row++) {

            const edges = [];

            for (let column = 0; column < game.size; column++) {
                edges.push(0);
            }

            game.horizontalEdges.push(edges);

        }


        // Vertical edges:
        // size rows, each with (size + 1) edges.

        for (let row = 0; row < game.size; row++) {

            const edges = [];

            for (let column = 0; column <= game.size; column++) {
                edges.push(0);
            }

            game.verticalEdges.push(edges);

        }


        // Boxes:
        // 0 = empty
        // 1 = Player 1
        // 2 = Player 2

        for (let row = 0; row < game.size; row++) {

            const boxes = [];

            for (let column = 0; column < game.size; column++) {
                boxes.push(0);
            }

            game.boxes.push(boxes);

        }


        window.playmateGamePaused = false;
        window.playmateCurrentTurn = 1;
        window.playmateGameResult = null;


        updatePlayerNames();
        updateScores();
        updateTurn();

        hideGameMenu();
        hidePauseOverlay();

        const resultScreen = getElement("resultScreen");

        if (resultScreen) {
            resultScreen.hidden = true;
        }

        createBoard();


        const timerEnabled = Boolean(settings.timerEnabled);

        const timer = getElement("gameTimer");

        if (timer) {
            timer.hidden = !timerEnabled;
        }

        if (timerEnabled) {
            startTimer();
        } else {
            updateTimerDisplay();
        }


        console.log(
            "PLAYMATE game started:",
            game.size + " x " + game.size
        );

    }


    // =====================================
    // 5. PLAYER NAMES AND COLORS
    // =====================================

    function updatePlayerNames() {

        const player1 = getPlayer(0);
        const player2 = getPlayer(1);

        const name1 = getElement("gamePlayer1Name");
        const name2 = getElement("gamePlayer2Name");

        if (name1) {
            name1.textContent = player1.name;
        }

        if (name2) {
            name2.textContent = player2.name;
        }

        const scoreOne = document.querySelector(".player-one-score");
        const scoreTwo = document.querySelector(".player-two-score");

        if (scoreOne) {
            scoreOne.style.setProperty("--player-color", player1.color);
        }

        if (scoreTwo) {
            scoreTwo.style.setProperty("--player-color", player2.color);
        }

    }


    // =====================================
    // 6. SCORE DISPLAY
    // =====================================

    function updateScores() {

        const score1 = getElement("player1Score");
        const score2 = getElement("player2Score");

        if (score1) {
            score1.textContent = game.scores[0];
        }

        if (score2) {
            score2.textContent = game.scores[1];
        }

    }


    // =====================================
    // 7. TURN DISPLAY
    // =====================================

    function updateTurn() {

        const player = getCurrentPlayer();

        const indicator = getElement("turnIndicator");
        const turnText = getElement("turnText");

        window.playmateCurrentTurn = game.currentPlayer;

        if (turnText) {

            if (typeof window.playmateTurnText === "function") {

                turnText.textContent = window.playmateTurnText(
                    game.currentPlayer,
                    player.name
                );

            } else {

                turnText.textContent = player.name + "'s Turn";

            }

        }


        if (indicator) {

            indicator.style.setProperty(
                "--turn-color",
                player.color
            );

            indicator.style.color = player.color;

        }


        const playerOne = document.querySelector(".player-one-score");
        const playerTwo = document.querySelector(".player-two-score");

        if (playerOne) {
            playerOne.classList.toggle(
                "active-player",
                game.currentPlayer === 1
            );
        }

        if (playerTwo) {
            playerTwo.classList.toggle(
                "active-player",
                game.currentPlayer === 2
            );
        }

        const gameScreen = getElement("gameScreen");

        if (gameScreen) {
            gameScreen.classList.toggle(
                "player-two-turn",
                game.currentPlayer === 2
            );
        }

    }


    // =====================================
    // 8. CREATE GAME BOARD
    // =====================================

    function createBoard() {

        const board = getElement("gameBoard");

        if (!board) {
            console.error("Game board element not found.");
            return;
        }

        board.innerHTML = "";

        const size = game.size;

        const dimension =
            size * DOT_SPACING + BOARD_PADDING * 2;


        const svg = createSVGElement("svg", {
            viewBox: "0 0 " + dimension + " " + dimension,
            width: "100%",
            height: "100%",
            role: "group",
            "aria-label": "Dots and Boxes board",
            preserveAspectRatio: "xMidYMid meet"
        });


        // Board background.

        const background = createSVGElement("rect", {
            x: 0,
            y: 0,
            width: dimension,
            height: dimension,
            fill: "transparent"
        });

        svg.appendChild(background);


        // Box areas.

        const boxLayer = createSVGElement("g", {
            class: "box-layer"
        });


        for (let row = 0; row < size; row++) {

            for (let column = 0; column < size; column++) {

                const x = BOARD_PADDING + column * DOT_SPACING;
                const y = BOARD_PADDING + row * DOT_SPACING;

                const box = createSVGElement("rect", {
                    x: x,
                    y: y,
                    width: DOT_SPACING,
                    height: DOT_SPACING,
                    fill: "transparent",
                    stroke: "none",
                    class: "game-box",
                    "data-row": row,
                    "data-column": column
                });

                boxLayer.appendChild(box);

            }

        }

        svg.appendChild(boxLayer);


        // Line layer.

        const lineLayer = createSVGElement("g", {
            class: "line-layer"
        });


        // Horizontal edges.

        for (let row = 0; row <= size; row++) {

            for (let column = 0; column < size; column++) {

                const x1 = BOARD_PADDING + column * DOT_SPACING;
                const x2 = x1 + DOT_SPACING;
                const y = BOARD_PADDING + row * DOT_SPACING;

                const line = createSVGElement("line", {
                    x1: x1,
                    y1: y,
                    x2: x2,
                    y2: y,

                    stroke: "transparent",
                    "stroke-width": HIT_WIDTH,
                    "stroke-linecap": "round",

                    class: "board-edge horizontal-edge",

                    "data-row": row,
                    "data-column": column,

                    "data-orientation": "horizontal",

                    "pointer-events": "stroke"
                });

                line.addEventListener("click", () => {
                    makeMove("horizontal", row, column);
                });

                line.addEventListener("keydown", event => {

                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        makeMove("horizontal", row, column);
                    }

                });

                line.setAttribute("tabindex", "0");
                line.setAttribute("role", "button");
                line.setAttribute(
                    "aria-label",
                    "Draw horizontal line"
                );

                lineLayer.appendChild(line);

            }

        }


        // Vertical edges.

        for (let row = 0; row < size; row++) {

            for (let column = 0; column <= size; column++) {

                const x = BOARD_PADDING + column * DOT_SPACING;
                const y1 = BOARD_PADDING + row * DOT_SPACING;
                const y2 = y1 + DOT_SPACING;

                const line = createSVGElement("line", {
                    x1: x,
                    y1: y1,
                    x2: x,
                    y2: y2,

                    stroke: "transparent",
                    "stroke-width": HIT_WIDTH,
                    "stroke-linecap": "round",

                    class: "board-edge vertical-edge",

                    "data-row": row,
                    "data-column": column,

                    "data-orientation": "vertical",

                    "pointer-events": "stroke"
                });

                line.addEventListener("click", () => {
                    makeMove("vertical", row, column);
                });

                line.addEventListener("keydown", event => {

                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        makeMove("vertical", row, column);
                    }

                });

                line.setAttribute("tabindex", "0");
                line.setAttribute("role", "button");
                line.setAttribute(
                    "aria-label",
                    "Draw vertical line"
                );

                lineLayer.appendChild(line);

            }

        }


        svg.appendChild(lineLayer);


        // Dot layer.

        const dotLayer = createSVGElement("g", {
            class: "dot-layer"
        });


        for (let row = 0; row <= size; row++) {

            for (let column = 0; column <= size; column++) {

                const x = BOARD_PADDING + column * DOT_SPACING;
                const y = BOARD_PADDING + row * DOT_SPACING;

                const dot = createSVGElement("circle", {
                    cx: x,
                    cy: y,
                    r: DOT_RADIUS,
                    fill: "#30343B",
                    class: "board-dot"
                });

                dotLayer.appendChild(dot);

            }

        }

        svg.appendChild(dotLayer);


        board.appendChild(svg);

        game.svg = svg;

    }


    // =====================================
    // 9. MAKE A MOVE
    // =====================================

    function makeMove(orientation, row, column) {

        if (game.paused || game.finished) {
            return;
        }

        if (orientation !== "horizontal" && orientation !== "vertical") {
            return;
        }

        let edgeArray;

        if (orientation === "horizontal") {
            edgeArray = game.horizontalEdges;
        } else {
            edgeArray = game.verticalEdges;
        }

        if (
            !edgeArray[row] ||
            typeof edgeArray[row][column] === "undefined"
        ) {
            return;
        }

        // Already drawn.

        if (edgeArray[row][column] !== 0) {
            return;
        }


        // Save current player's line.

        edgeArray[row][column] = game.currentPlayer;

        playAudio("line");


        // Check whether this line completed any boxes.

        const completed = checkCompletedBoxes(
            orientation,
            row,
            column
        );


        // Redraw the board.

        drawBoard();


        if (completed > 0) {

            game.scores[game.currentPlayer - 1] += completed;
            game.claimedBoxes += completed;

            updateScores();

            playAudio("box");

            // The player gets another turn.
            updateTurn();


            // All boxes claimed?

            if (game.claimedBoxes >= game.totalBoxes) {
                endGame();
            }

            return;
        }


        // No box completed, switch player.

        game.currentPlayer =
            game.currentPlayer === 1 ? 2 : 1;

        updateTurn();

    }


    // =====================================
    // 10. CHECK COMPLETED BOXES
    // =====================================

    function checkCompletedBoxes(orientation, row, column) {

        let completed = 0;

        const boxesToCheck = [];


        if (orientation === "horizontal") {

            // Box directly above the line.

            if (row > 0) {
                boxesToCheck.push([row - 1, column]);
            }

            // Box directly below the line.

            if (row < game.size) {
                boxesToCheck.push([row, column]);
            }

        } else {

            // Box directly to the left.

            if (column > 0) {
                boxesToCheck.push([row, column - 1]);
            }

            // Box directly to the right.

            if (column < game.size) {
                boxesToCheck.push([row, column]);
            }

        }


        boxesToCheck.forEach(([boxRow, boxColumn]) => {

            if (checkBox(boxRow, boxColumn)) {

                game.boxes[boxRow][boxColumn] =
                    game.currentPlayer;

                completed++;

            }

        });


        return completed;

    }


    function checkBox(row, column) {

        if (
            row < 0 ||
            column < 0 ||
            row >= game.size ||
            column >= game.size
        ) {
            return false;
        }


        // Box already claimed.

        if (game.boxes[row][column] !== 0) {
            return false;
        }


        const top = game.horizontalEdges[row][column];

        const bottom = game.horizontalEdges[row + 1][column];

        const left = game.verticalEdges[row][column];

        const right = game.verticalEdges[row][column + 1];


        return (
            top !== 0 &&
            bottom !== 0 &&
            left !== 0 &&
            right !== 0
        );

    }


    // =====================================
    // 11. DRAW BOARD STATE
    // =====================================

    function drawBoard() {

        if (!game.svg) {
            return;
        }

        const player1 = getPlayer(0);
        const player2 = getPlayer(1);


        // Draw completed boxes.

        const boxElements = game.svg.querySelectorAll(".game-box");

        boxElements.forEach(box => {

            const row = Number(box.dataset.row);
            const column = Number(box.dataset.column);

            const owner = game.boxes[row][column];

            if (owner === 1) {

                box.setAttribute("fill", player1.color);
                box.setAttribute("fill-opacity", "0.24");

            } else if (owner === 2) {

                box.setAttribute("fill", player2.color);
                box.setAttribute("fill-opacity", "0.24");

            } else {

                box.setAttribute("fill", "transparent");
                box.setAttribute("fill-opacity", "0");

            }

        });


        // Draw horizontal lines.

        const horizontalLines =
            game.svg.querySelectorAll(".horizontal-edge");


        horizontalLines.forEach(line => {

            const row = Number(line.dataset.row);
            const column = Number(line.dataset.column);

            const owner = game.horizontalEdges[row][column];

            if (owner !== 0) {

                const player = getPlayer(owner - 1);

                line.setAttribute("stroke", player.color);
                line.setAttribute("stroke-width", LINE_WIDTH);
                line.classList.add("drawn-edge");

                line.style.pointerEvents = "none";

            }

        });


        // Draw vertical lines.

        const verticalLines =
            game.svg.querySelectorAll(".vertical-edge");


        verticalLines.forEach(line => {

            const row = Number(line.dataset.row);
            const column = Number(line.dataset.column);

            const owner = game.verticalEdges[row][column];

            if (owner !== 0) {

                const player = getPlayer(owner - 1);

                line.setAttribute("stroke", player.color);
                line.setAttribute("stroke-width", LINE_WIDTH);
                line.classList.add("drawn-edge");

                line.style.pointerEvents = "none";

            }

        });

    }


    // =====================================
    // 12. TIMER
    // =====================================

    function startTimer() {

        stopTimer();

        game.timerInterval = setInterval(() => {

            if (game.paused || game.finished) {
                return;
            }

            game.seconds++;

            updateTimerDisplay();

        }, 1000);

    }


    function stopTimer() {

        if (game.timerInterval) {
            clearInterval(game.timerInterval);
            game.timerInterval = null;
        }

    }


    function updateTimerDisplay() {

        const display = getElement("timerDisplay");

        if (display) {
            display.textContent = formatTime(game.seconds);
        }

    }


    // =====================================
    // 13. PAUSE GAME
    // =====================================

    function pauseDotsBoxesGame() {

        if (game.finished || game.paused) {
            return;
        }

        game.paused = true;

        window.playmateGamePaused = true;

        stopMusic();

        hideGameMenu();

    }


    // =====================================
    // 14. RESUME GAME
    // =====================================

    function resumeDotsBoxesGame() {

        if (game.finished || !game.paused) {
            return;
        }

        game.paused = false;

        window.playmateGamePaused = false;

    }


    // =====================================
    // 15. STOP GAME
    // =====================================

    function stopDotsBoxesGame() {

        stopTimer();
        stopMusic();

        game.finished = true;
        game.paused = true;

        window.playmateGamePaused = true;

        hideGameMenu();
        hidePauseOverlay();

    }


    // =====================================
    // 16. END GAME
    // =====================================

    function endGame() {

        if (game.finished) {
            return;
        }

        game.finished = true;
        game.paused = true;

        window.playmateGamePaused = true;

        stopTimer();
        stopMusic();

        playAudio("winner");


        const player1 = getPlayer(0);
        const player2 = getPlayer(1);

        let winner = 0;
        let winnerName = "";


        if (game.scores[0] > game.scores[1]) {

            winner = 1;
            winnerName = player1.name;

        } else if (game.scores[1] > game.scores[0]) {

            winner = 2;
            winnerName = player2.name;

        }


        // Save result for language updates.

        window.playmateGameResult = {
            winner: winner,
            winnerName: winnerName,
            player1Name: player1.name,
            player2Name: player2.name,
            player1Score: game.scores[0],
            player2Score: game.scores[1],
            seconds: game.seconds
        };


        // Update result screen.

        const resultTitle = getElement("resultTitle");
        const resultSubtitle = getElement("resultSubtitle");
        const resultIcon = getElement("resultIcon");

        const resultPlayer1Name = getElement("resultPlayer1Name");
        const resultPlayer2Name = getElement("resultPlayer2Name");

        const resultPlayer1Score = getElement("resultPlayer1Score");
        const resultPlayer2Score = getElement("resultPlayer2Score");


        if (resultPlayer1Name) {
            resultPlayer1Name.textContent = player1.name;
        }

        if (resultPlayer2Name) {
            resultPlayer2Name.textContent = player2.name;
        }

        if (resultPlayer1Score) {
            resultPlayer1Score.textContent = game.scores[0];
        }

        if (resultPlayer2Score) {
            resultPlayer2Score.textContent = game.scores[1];
        }


        if (winner === 0) {

            if (resultTitle) {
                resultTitle.textContent = "It's a Draw!";
            }

            if (resultSubtitle) {
                resultSubtitle.textContent =
                    "Both players played really well.";
            }

            if (resultIcon) {
                resultIcon.textContent = "🤝";
            }

        } else {

            if (resultTitle) {
                resultTitle.textContent = winnerName + " Wins!";
            }

            if (resultSubtitle) {
                resultSubtitle.textContent =
                    "Great game! Well played.";
            }

            if (resultIcon) {
                resultIcon.textContent = "🏆";
            }

        }


        hideGameMenu();
        hidePauseOverlay();


        // Tell app.js to display the result screen.

        window.dispatchEvent(
            new CustomEvent("playmate:game-ended")
        );


        console.log("PLAYMATE game completed.", window.playmateGameResult);

    }


    // =====================================
    // 17. MENU HELPERS
    // =====================================

    function hideGameMenu() {

        const menu = getElement("gameMenu");

        if (menu) {
            menu.hidden = true;
        }

    }


    function hidePauseOverlay() {

        const overlay = getElement("pauseOverlay");

        if (overlay) {
            overlay.hidden = true;
        }

    }


    // =====================================
    // 18. PUBLIC GAME FUNCTIONS
    // =====================================

    window.startDotsBoxesGame = startDotsBoxesGame;

    window.pauseDotsBoxesGame = pauseDotsBoxesGame;

    window.resumeDotsBoxesGame = resumeDotsBoxesGame;

    window.stopDotsBoxesGame = stopDotsBoxesGame;


    // =====================================
    // 19. DEBUG INFO
    // =====================================

    window.playmateGetGameState = function () {

        return {
            size: game.size,
            currentPlayer: game.currentPlayer,
            scores: game.scores.slice(),
            paused: game.paused,
            finished: game.finished,
            seconds: game.seconds,
            claimedBoxes: game.claimedBoxes,
            totalBoxes: game.totalBoxes
        };

    };


    console.log("PLAYMATE game engine loaded.");

})();
