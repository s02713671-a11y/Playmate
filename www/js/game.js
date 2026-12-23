
/* =========================================
   PLAYMATE 1.0
   DOTS AND BOXES + DOTTY AI ENGINE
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

        svg: null,

        aiTimeout: null,
        aiThinking: false,

        mode: "twoPlayers"

    };


    // =====================================
    // 3. BASIC HELPERS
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
    // 4. DOTTY AI HELPERS
    // =====================================

    function isDottyMode() {

        return Boolean(
            window.playmateState &&
            window.playmateState.mode === "dotty"
        );

    }


    function getDottyDifficulty() {

        return window.playmateState?.difficulty || "easy";

    }


    function isDottyTurn() {

        return isDottyMode() && game.currentPlayer === 2;

    }


    function clearDottyTimer() {

        if (game.aiTimeout) {
            clearTimeout(game.aiTimeout);
            game.aiTimeout = null;
        }

        game.aiThinking = false;

    }


    // =====================================
    // 5. DOTTY BOARD ANALYSIS
    // =====================================

    function getBoxSideCount(row, column) {

        return [
            game.horizontalEdges[row][column],
            game.horizontalEdges[row + 1][column],
            game.verticalEdges[row][column],
            game.verticalEdges[row][column + 1]
        ].filter(edge => edge !== 0).length;

    }


    function getAdjacentBoxes(orientation, row, column) {

        const boxes = [];

        if (orientation === "horizontal") {

            if (row > 0) {
                boxes.push([row - 1, column]);
            }

            if (row < game.size) {
                boxes.push([row, column]);
            }

        } else {

            if (column > 0) {
                boxes.push([row, column - 1]);
            }

            if (column < game.size) {
                boxes.push([row, column]);
            }

        }

        return boxes;

    }


    function getLegalDottyMoves() {

        const moves = [];

        for (let row = 0; row <= game.size; row++) {

            for (let column = 0; column < game.size; column++) {

                if (game.horizontalEdges[row][column] === 0) {

                    moves.push({
                        orientation: "horizontal",
                        row,
                        column
                    });

                }

            }

        }


        for (let row = 0; row < game.size; row++) {

            for (let column = 0; column <= game.size; column++) {

                if (game.verticalEdges[row][column] === 0) {

                    moves.push({
                        orientation: "vertical",
                        row,
                        column
                    });

                }

            }

        }

        return moves;

    }


    function evaluateDottyMove(move) {

        const adjacent = getAdjacentBoxes(
            move.orientation,
            move.row,
            move.column
        );

        let captures = 0;
        let danger = 0;

        adjacent.forEach(([row, column]) => {

            if (game.boxes[row][column] !== 0) {
                return;
            }

            const sides = getBoxSideCount(row, column);

            if (sides === 3) {
                captures++;
            } else if (sides === 2) {
                danger++;
            }

        });

        return {
            ...move,
            captures,
            danger
        };

    }


    // =====================================
    // 6. DOTTY MOVE DECISION
    // =====================================

    function chooseDottyMove() {

        const moves = getLegalDottyMoves();

        if (moves.length === 0) {
            return null;
        }

        const evaluated = moves.map(evaluateDottyMove);

        const difficulty = getDottyDifficulty();


        // EASY

        if (difficulty === "easy") {

            const captures = evaluated.filter(
                move => move.captures > 0
            );

            const choices = captures.length > 0
                ? captures
                : evaluated;

            return choices[
                Math.floor(Math.random() * choices.length)
            ];

        }


        // MEDIUM

        if (difficulty === "medium") {

            const captures = evaluated.filter(
                move => move.captures > 0
            );

            if (captures.length > 0) {

                captures.sort(
                    (a, b) => b.captures - a.captures
                );

                return captures[0];

            }

            const safeMoves = evaluated.filter(
                move => move.danger === 0
            );

            const choices = safeMoves.length > 0
                ? safeMoves
                : evaluated;

            return choices[
                Math.floor(Math.random() * choices.length)
            ];

        }


        // HARD

        if (difficulty === "hard") {

            const captures = evaluated.filter(
                move => move.captures > 0
            );

            if (captures.length > 0) {

                captures.sort(
                    (a, b) => b.captures - a.captures
                );

                return captures[0];

            }

            const safeMoves = evaluated.filter(
                move => move.danger === 0
            );

            if (safeMoves.length > 0) {

                return safeMoves[
                    Math.floor(Math.random() * safeMoves.length)
                ];

            }

            evaluated.sort(
                (a, b) => a.danger - b.danger
            );

            return evaluated[0];

        }

        return evaluated[0];

    }


    // =====================================
    // 7. DOTTY AUTO PLAY
    // =====================================

    function scheduleDottyMove() {

        clearDottyTimer();

        if (
            !isDottyTurn() ||
            game.paused ||
            game.finished
        ) {
            return;
        }

        game.aiThinking = true;

        game.aiTimeout = setTimeout(() => {

            game.aiTimeout = null;
            game.aiThinking = false;

            if (
                !isDottyTurn() ||
                game.paused ||
                game.finished
            ) {
                return;
            }

            const move = chooseDottyMove();

            if (!move) {
                return;
            }

            makeMove(
                move.orientation,
                move.row,
                move.column,
                true
            );

        }, 750);

    }


    // =====================================
    // 8. START GAME
    // =====================================

    function startDotsBoxesGame() {

        stopTimer();
        stopMusic();
        clearDottyTimer();

        const settings = window.playmateState
            ? window.playmateState.settings
            : {};

        game.size = Math.max(
            4,
            Math.min(10, Number(settings.gridSize) || 5)
        );

        game.mode = isDottyMode()
            ? "dotty"
            : "twoPlayers";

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


        // Horizontal edges

        for (let row = 0; row <= game.size; row++) {

            const edges = [];

            for (let column = 0; column < game.size; column++) {
                edges.push(0);
            }

            game.horizontalEdges.push(edges);

        }


        // Vertical edges

        for (let row = 0; row < game.size; row++) {

            const edges = [];

            for (let column = 0; column <= game.size; column++) {
                edges.push(0);
            }

            game.verticalEdges.push(edges);

        }


        // Boxes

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
            game.size + " x " + game.size,
            "Mode:",
            game.mode
        );

    }


    // =====================================
    // 9. PLAYER NAMES AND COLORS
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
            scoreOne.style.setProperty(
                "--player-color",
                player1.color
            );
        }

        if (scoreTwo) {
            scoreTwo.style.setProperty(
                "--player-color",
                player2.color
            );
        }

    }


    // =====================================
    // 10. SCORE DISPLAY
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
    // 11. TURN DISPLAY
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
    // 12. CREATE GAME BOARD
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


        // Background

        const background = createSVGElement("rect", {

            x: 0,
            y: 0,

            width: dimension,
            height: dimension,

            fill: "transparent"

        });

        svg.appendChild(background);


        // Box layer

        const boxLayer = createSVGElement("g", {
            class: "box-layer"
        });


        for (let row = 0; row < size; row++) {

            for (let column = 0; column < size; column++) {

                const x = BOARD_PADDING + column * DOT_SPACING;
                const y = BOARD_PADDING + row * DOT_SPACING;

                const box = createSVGElement("rect", {

                    x,
                    y,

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


        // Line layer

        const lineLayer = createSVGElement("g", {
            class: "line-layer"
        });


        // Horizontal edges

        for (let row = 0; row <= size; row++) {

            for (let column = 0; column < size; column++) {

                const x1 = BOARD_PADDING + column * DOT_SPACING;
                const x2 = x1 + DOT_SPACING;

                const y = BOARD_PADDING + row * DOT_SPACING;

                const line = createSVGElement("line", {

                    x1,
                    y1: y,

                    x2,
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

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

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


        // Vertical edges

        for (let row = 0; row < size; row++) {

            for (let column = 0; column <= size; column++) {

                const x = BOARD_PADDING + column * DOT_SPACING;

                const y1 = BOARD_PADDING + row * DOT_SPACING;
                const y2 = y1 + DOT_SPACING;

                const line = createSVGElement("line", {

                    x1: x,
                    y1,

                    x2: x,
                    y2,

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

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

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


        // Dot layer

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
    // 13. MAKE A MOVE
    // =====================================

    function makeMove(
        orientation,
        row,
        column,
        isAiMove = false
    ) {

        // Block human moves during DOTTY turn.

        if (isDottyTurn() && !isAiMove) {
            return;
        }

        // Only DOTTY can make AI moves.

        if (isAiMove && !isDottyTurn()) {
            return;
        }

        if (game.paused || game.finished) {
            return;
        }

        if (
            orientation !== "horizontal" &&
            orientation !== "vertical"
        ) {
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


        // Check completed boxes.

        const completed = checkCompletedBoxes(
            orientation,
            row,
            column
        );


        drawBoard();


        // Box completed: same player gets another turn.

        if (completed > 0) {

            game.scores[game.currentPlayer - 1] += completed;

            game.claimedBoxes += completed;

            updateScores();

            playAudio("box");

            updateTurn();


            if (game.claimedBoxes >= game.totalBoxes) {

                endGame();

                return;

            }


            // DOTTY gets another move if it completed a box.

            if (isDottyTurn()) {
                scheduleDottyMove();
            }

            return;

        }


        // No box completed: switch player.

        game.currentPlayer =
            game.currentPlayer === 1 ? 2 : 1;

        updateTurn();


        // If it is now DOTTY's turn, schedule its move.

        if (isDottyTurn()) {
            scheduleDottyMove();
        }

    }


    // =====================================
    // 14. CHECK COMPLETED BOXES
    // =====================================

    function checkCompletedBoxes(orientation, row, column) {

        let completed = 0;

        const boxesToCheck = [];


        if (orientation === "horizontal") {

            if (row > 0) {
                boxesToCheck.push([row - 1, column]);
            }

            if (row < game.size) {
                boxesToCheck.push([row, column]);
            }

        } else {

            if (column > 0) {
                boxesToCheck.push([row, column - 1]);
            }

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
    // 15. DRAW BOARD STATE
    // =====================================

    function drawBoard() {

        if (!game.svg) {
            return;
        }

        const player1 = getPlayer(0);
        const player2 = getPlayer(1);


        // Completed boxes

        const boxElements =
            game.svg.querySelectorAll(".game-box");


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


        // Horizontal lines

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


        // Vertical lines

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
    // 16. TIMER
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
    // 17. PAUSE GAME
    // =====================================

    function pauseDotsBoxesGame() {

        if (game.finished || game.paused) {
            return;
        }

        game.paused = true;

        window.playmateGamePaused = true;

        clearDottyTimer();

        stopMusic();

        hideGameMenu();

    }


    // =====================================
    // 18. RESUME GAME
    // =====================================

    function resumeDotsBoxesGame() {

        if (game.finished || !game.paused) {
            return;
        }

        game.paused = false;

        window.playmateGamePaused = false;


        // Continue DOTTY's turn if it was interrupted.

        if (isDottyTurn()) {
            scheduleDottyMove();
        }

    }


    // =====================================
    // 19. STOP GAME
    // =====================================

    function stopDotsBoxesGame() {

        stopTimer();
        stopMusic();

        clearDottyTimer();

        game.finished = true;
        game.paused = true;

        window.playmateGamePaused = true;

        hideGameMenu();
        hidePauseOverlay();

    }


    // =====================================
    // 20. END GAME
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

        clearDottyTimer();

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


        window.playmateGameResult = {

            winner,
            winnerName,

            player1Name: player1.name,
            player2Name: player2.name,

            player1Score: game.scores[0],
            player2Score: game.scores[1],

            seconds: game.seconds

        };


        // Result screen elements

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


        window.dispatchEvent(
            new CustomEvent("playmate:game-ended")
        );


        console.log(
            "PLAYMATE game completed.",
            window.playmateGameResult
        );

    }


    // =====================================
    // 21. MENU HELPERS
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
    // 22. PUBLIC GAME FUNCTIONS
    // =====================================

    window.startDotsBoxesGame = startDotsBoxesGame;

    window.pauseDotsBoxesGame = pauseDotsBoxesGame;

    window.resumeDotsBoxesGame = resumeDotsBoxesGame;

    window.stopDotsBoxesGame = stopDotsBoxesGame;


    // =====================================
    // 23. DEBUG INFO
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
            totalBoxes: game.totalBoxes,

            mode: game.mode,

            aiThinking: game.aiThinking

        };

    };


    console.log("PLAYMATE game engine loaded.");

})();
