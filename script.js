
const games = [
    {
        id: 1,
        title: "Hollow Knight",
        normalPrice: 14.99,
        salePrice: 7.49,
        store: "Steam"
    },
    {
        id: 2,
        title: "Stardew Valley",
        normalPrice: 13.99,
        salePrice: 13.99,
        store: "GOG"
    },
    {
        id: 3,
        title: "Celeste",
        normalPrice: 19.99,
        salePrice: 4.99,
        store: "Steam"
    },
    {
        id: 4,
        title: "Hades",
        normalPrice: 24.99,
        salePrice: 12.49,
        store: "Epic Games"
    },
    {
        id: 5,
        title: "Portal 2",
        normalPrice: 9.99,
        salePrice: 0.99,
        store: "Steam"
    },
    {
        id: 6,
        title: "Terraria",
        normalPrice: 9.99,
        salePrice: 9.99,
        store: "GOG"
    },
    {
        id: 7,
        title: "Disco Elysium",
        normalPrice: 39.99,
        salePrice: 9.99,
        store: "GOG"
    },
    {
        id: 8,
        title: "Cuphead",
        normalPrice: 19.99,
        salePrice: 14.99,
        store: "Steam"
    }
];

// PART A: FUNCTION 1
function getGamesOnSale(games) {
    return games.filter(function(game) {
        return game.salePrice < game.normalPrice;
    });
}

// PART A: FUNCTION 2
function calculateDiscount(game) {
    const discount = game.normalPrice - game.salePrice;
    return (discount / game.normalPrice) * 100;
}

// PART A: FUNCTION 3
function getCheapestGame(games) {
    return games.reduce(function(cheapest, currentGame) {
        if (currentGame.salePrice < cheapest.salePrice) {
            return currentGame;
        }

        return cheapest;
    });
}

// PART A: FUNCTION 4
function searchGames(games, searchTerm) {
    return games.filter(function(game) {
        return game.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
}

// TEST THE FUNCTIONS
console.log("Games on sale:", getGamesOnSale(games));
console.log("Hollow Knight discount:", calculateDiscount(games[0]));
console.log("Cheapest game:", getCheapestGame(games));
console.log("Search results:", searchGames(games, "HOLLOW"));

// PART B: DISPLAY GAMES

const gamesContainer = document.getElementById("games-container");

function displayGames(gamesToDisplay) {
    if (!gamesContainer) {
        console.error("Could not find games-container in index.html");
        return;
    }

    gamesContainer.innerHTML = "";

    if (gamesToDisplay.length === 0) {
        gamesContainer.innerHTML = "<p>No games found.</p>";
        return;
    }

    gamesToDisplay.forEach(function(game) {
        const isOnSale = game.salePrice < game.normalPrice;

        const gameCard = document.createElement("div");
        gameCard.className = "game-card";

        gameCard.innerHTML = `
            <h3>${game.title}</h3>
            <p>Store: ${game.store}</p>

            <p class="${isOnSale ? "original-price" : ""}">
                Normal price: R${game.normalPrice.toFixed(2)}
            </p>

            <p class="sale-price">
                Sale price: R${game.salePrice.toFixed(2)}
            </p>

            ${isOnSale ? '<span class="sale-badge">ON SALE</span>' : ""}
        `;

        gamesContainer.appendChild(gameCard);
    });
}

// PART C: LIVE SEARCH

const searchInput = document.getElementById("search-input");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        const searchTerm = searchInput.value;

        const filteredGames = searchGames(games, searchTerm);

        displayGames(filteredGames);
    });
}

// Display all games when the page loads
displayGames(games);
