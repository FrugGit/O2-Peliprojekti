//  Hakee palvelimelle tallennetut pisteet
function loadScores(resultElement) {
  fetch("https://o2-peliprojekti.onrender.com/api/scores")
    .then((response) => response.json())
    .then((data) => {
      resultElement.innerHTML = data
        .map((player) => `<p>${player.name}: ${player.score}</p>`)
        .join("");
    })
    .catch((error) => {
      console.error("Error", error);
      resultElement.textContent = "Could not connect to server";
    });
}

// fetchiin tarvihtee vielä oikean urlin kun on julkaistu sovellus
// Tallentaa pelaajan pisteet palvelimelle
function saveScore(name, score) {
  const player = {
    name: name,
    score: score,
  };
  fetch("https://o2-peliprojekti.onrender.com/api/scores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(player),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to save score");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      console.error("Error saving score:", error);
    });
}
