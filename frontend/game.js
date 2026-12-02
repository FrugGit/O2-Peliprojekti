const gridWidth = 20;
const gridHeight = 15;

// gameState sisältää pelissä käytettävät ominaisuudet etteivät ne vain loju tuolla globaalisti;
// gameState käytetään parametrina funktioissa joko klassisesti jolloin:
// -funktiossa viitataan gameStateen state-parametrilla, esim. state.gameWon
// tai  eri tyylillä esim. insertDataCenter({ dataCenters, removedDataCenters }), jolloin:
// -funktiossa viitataan suoraan gameStaten sisältöön.
const gameState = {
  gameover: false,
  gameWon: false,
  dataCenterSpeed: 1.6,
  currentPlayerPosition: 290,
  isGoingRight: true,
  direction: 1,
  dataCenterID: undefined,
  dataCenters: [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58,
    59,
  ],
  removedDataCenters: [],
};

function calculateScore() {
  return gameState.removedDataCenters.length * 5;
}

const createGridOn = (parentID) => {
  const parentElement = document.getElementById(parentID);
  console.log(parentElement);
  const grid = document.createElement("div");
  grid.classList.add("grid");
  parentElement.appendChild(grid);
  return grid;
};

const grid = createGridOn("game-container");

// muutettu gridin luonti funktioksi
function createGridBlocks(width, height) {
  for (let i = 0; i < width * height; i++) {
    const square = document.createElement("div");
    grid.appendChild(square);
  }
}

createGridBlocks(gridWidth, gridHeight);

// muutettu nimeksi gameGrid pelkän gridin sijaan; selventävä muutos
const gameGrid = Array.from(document.querySelectorAll(".grid div"));

console.log(gameState);

// funktio luo datacenterin ruudun sisään
function insertDataCenter({ dataCenters, removedDataCenters }) {
  for (let i = 0; i < dataCenters.length; i++) {
    if (!removedDataCenters.includes(i)) {
      gameGrid[dataCenters[i]].classList.add("datacenter");
    }
  }
}

insertDataCenter(gameState);

// poistaa datacenterin omasta ruudustaan jotta se voi joko siirtyä seuraavaan tai pois pelistä
function removeFromGrid({ dataCenters }) {
  for (let i = 0; i < dataCenters.length; i++) {
    gameGrid[dataCenters[i]].classList.remove("datacenter");
  }
}

const movePlayer = (event, state) => {
  if (state.gameover || state.gameWon) {
    return;
  }
  // nuolinäppäinten painallusten eventit täällä
  const oldPosition = state.currentPlayerPosition;
  const column = oldPosition % gridWidth;

  if (event.key === "ArrowLeft" && column > 0) {
    state.currentPlayerPosition--;
  } else if (event.key === "ArrowRight" && column < gridWidth - 1) {
    state.currentPlayerPosition++;
  } else {
    return;
  }
  gameGrid[oldPosition].classList.remove("shooter");
  gameGrid[state.currentPlayerPosition].classList.add("shooter");

  if (gameGrid[state.currentPlayerPosition].classList.contains("datacenter")) {
    state.gameover = true;
    clearInterval(dataCenterID);
    showEndScreen("GAME OVER", calculateScore());
    return;
  }
};

gameGrid[gameState.currentPlayerPosition].classList.add("shooter");
document.addEventListener("keydown", event => movePlayer(event, gameState));

// kuinka usein ammus lähtee pelaajasta:
setInterval(() => shoot(gameState), 700);

//ampumisen funktio
function shoot({currentPlayerPosition, dataCenters, removedDataCenters}) {
    let gunShot
    let currentShotPosition = currentPlayerPosition
    function moveShooter() {
        if (gameState.gameover || gameState.gameWon) {
            clearInterval(gunShot);
            return;
        }
        gameGrid[currentShotPosition].classList.remove("bullet")
        currentShotPosition -= gridWidth

        if (currentShotPosition < 0) {
            clearInterval(gunShot)
            return
        }

        gameGrid[currentShotPosition].classList.add("bullet")

        if (gameGrid[currentShotPosition].classList.contains("datacenter")) {
            gameGrid[currentShotPosition].classList.remove("bullet")
            gameGrid[currentShotPosition].classList.remove("datacenter")
            gameGrid[currentShotPosition].classList.add("boom")

            setTimeout(() => gameGrid[currentShotPosition].classList.remove("boom"), 300)
            clearInterval(gunShot)

            const dataCenterRemoved = dataCenters.indexOf(currentShotPosition)
            removedDataCenters.push(dataCenterRemoved)

            if (removedDataCenters.length === dataCenters.length) {
                gameState.gameWon = true
                clearInterval(dataCenterID)
                showEndScreen("YOU WIN!")
            }
        }
    }
    gameGrid[currentShotPosition].classList.remove("bullet");
    currentShotPosition -= gridWidth;

    if (currentShotPosition < 0) {
      clearInterval(gunShot);
      return;
    }

    gameGrid[currentShotPosition].classList.add("bullet");

    if (gameGrid[currentShotPosition].classList.contains("datacenter")) {
      gameGrid[currentShotPosition].classList.remove("bullet");
      gameGrid[currentShotPosition].classList.remove("datacenter");
      gameGrid[currentShotPosition].classList.add("boom");

      setTimeout(
        () => gameGrid[currentShotPosition].classList.remove("boom"),
        300,
      );
      clearInterval(gunShot);

      const dataCenterRemoved = dataCenters.indexOf(currentShotPosition);
      removedDataCenters.push(dataCenterRemoved);
    }
  }
  gunShot = setInterval(moveShooter, 100);
}

function dataCenterPhysics(state) {
  const leftEdge = state.dataCenters[0] % gridWidth === 0;
  const rightEdge =
    state.dataCenters[state.dataCenters.length - 1] % gridWidth ===
    gridWidth - 1;
  removeFromGrid(gameState);

  if (rightEdge && state.isGoingRight) {
    for (let i = 0; i < state.dataCenters.length; i++) {
      state.dataCenters[i] += gridWidth + 1;
      state.direction = -1;
      state.isGoingRight = false;
    }
  }

  if (leftEdge && !state.isGoingRight) {
    for (let i = 0; i < state.dataCenters.length; i++) {
      state.dataCenters[i] += gridWidth - 1;
      state.direction = 1;
      state.isGoingRight = true;
    }
  }

    for (let i = 0; i < state.dataCenters.length; i++) {
        if (!state.removedDataCenters.includes(i) &&
            state.dataCenters[i] >= gridWidth * (gridHeight - 1)) {
            state.gameover = true
            clearInterval(dataCenterID)
            setTimeout(() => {
                showEndScreen("GAME OVER")
            }, 1000)
            return
        }
    }

    insertDataCenter(state)

  insertDataCenter(gameState);

}
dataCenterID = setInterval(() => dataCenterPhysics(gameState), 600);

// console.log(gameState.gameover, gameState.gameWon)
