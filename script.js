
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


function getGamesOnSale(games) {
    return games.filter(game => game.salePrice < game.normalPrice);
}

const gamesOnSale = getGamesOnSale(games);

console.log(gamesOnSale);


function calculateDiscount(game) {
    const discount = game.normalPrice - game.salePrice;

    return (discount / game.normalPrice) * 100;
}

console.log(calculateDiscount(games[0]));


function getCheapestGame(games) {
    return games.reduce((cheapest, currentGame) => {
        if (currentGame.salePrice < cheapest.salePrice) {
            return currentGame;
        }

        return cheapest;
    });
}

const cheapestGame = getCheapestGame(games);

console.log(cheapestGame);


const gamesContainer = document.getElementById("games-container");

function displayGames(games) {
    gamesContainer.innerHTML = "";

    games.forEach(game => {
        const isOnSale = game.salePrice < game.normalPrice;

        const gameCard = document.createElement("div");
        gameCard.className = "game-card";

        gameCard.innerHTML = `
            <h3>${game.title}</h3>

            <p>Store: ${game.store}</p>

            <p class="original-price">
                Normal price: R${game.normalPrice.toFixed(2)}
            </p>

            <p class="sale-price">
                Sale price: R${game.salePrice.toFixed(2)}
            </p>

            ${isOnSale ? '<span class="sale-badge">ON SALE</span>' : ''}
        `;

        gamesContainer.appendChild(gameCard);
    });
}

displayGames(games);
