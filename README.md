# O2-Peliprojekti

# [Server Slayer](https://o2-peliprojekti.onrender.com/)

## Peli-idea ja tavoite

Olet luonnon ystävä, ja lähimetsääsi on pesiytynyt suuri määrä datakeskuksia. Tavoitteenasi on vaikuttaa ne pois ekologisuuden voimalla.

## Ominaisuudet ja toiminnallisuus

<!-- TÄYDENNETÄÄN -->

## Tiimin jäsenet

Altina, Kia, Roope ja Venla

## Käytetyt teknologiat

- Python
- Flask
- JSON file storage
- Vanilla Javascript
- HTML
- CSS

## Ohjeet

Pelaaja "ampuu" automaattisesti, pelaajaa liikutetaan vasemmalla nuolinäppäimellä vasemmalle, ja oikealla nuolinäppäimellä oikealle. Pelin tavoite on päästä eroon jokaisesta datakeskuksesta. Mikäli datakeskukset ehtivät peliruudun alareunaan asti tai koskettavat pelaajaa, peli päättyy.

## Työnjako

Altina: Sivu navigointi, Pelin aloitusvalikko, Pelin lopetuksen tekeminen.

Kia: Etusivun, pelisivun ja yhteystietosivun HTML-rakenteen toteuttaminen ja muokkaaminen.

Verkkosivujen ulkoasun suunnittelu ja CSS-tyylien muokkaaminen.

Sivujen responsiivisuuden parantaminen.

Navigointivalikon toteuttaminen ja yhdistäminen ryhmän JavaScript-koodiin.

Yhteystietosivun kuvan ja yhteystietojen lisääminen.

Pelin käynnistymiseen ja ampumiseen liittyvien virheiden korjaaminen.

Pelin nopeuden säätäminen ja ajastimien korjaaminen.

Pelin lopetusruudun ja pelaajan nimikyselyn muokkaaminen.

API-yhteyden yhdistäminen pelisivuun.

Flask-palvelimen käyttöönotto ja pisteiden tallentamisen testaaminen.

Pelin testaaminen ja JavaScript-virheiden selvittäminen selaimen kehittäjätyökaluilla.

Roope: Flask, api, pistetaulukko, pisteiden ylläpito ja render palvelu.

Venla: Pelilogiikka (js); kuinka pelin osat vuorovaikuttavat keskenään, pelin clipart, ...

## Backend dokumentaatio

### Backend

Backend on implementoitu Pythonia ja Flaskia käyttäen. Se hoitaa kommunikaation frontendin ja palvelimen välillä, sekä ylläpitää pelin pistetaulukkoa.

### API päätepisteet

| Päätepiste    | Metodi | Kuvaus                           |
| ------------- | ------ | -------------------------------- |
| `/api/test`   | GET    | Testaa API yhteyden              |
| `/api/scores` | GET    | Hakee kaikki tallennetut pisteet |
| `/api/scores` | POST   | Tallentaa pisteet                |

### Tietojen tallennus

Pelaajien pisteet ovat tallennettu `backend/jsondata/scores.json` JSON datana.

Pisteet on automaattisesti järjestetty laskevassa järjestyksessä korkeimmasta alkaen.

### Frontend kommunikaatio

Frontend kommunikoi Flaskin kanssa käyttäen JavaScript Fetch rajapintaa.

- `loadScores()` Hakee ja näyttää tallennetut pisteet.
- `saveScore(name, score)` Lähettää uuden pistemäärän backendille.
- Backend validoi syötetyn tiedon ennen sen tallentamista.
