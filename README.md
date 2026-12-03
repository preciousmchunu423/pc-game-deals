# PC Game Deals

Live site: [PC Game Deals](https://preciousmchunu423.github.io/pc-game-deals/)

## About the Project

PC Game Deals is a simple web application developed for the Silvertree Education Entry Assessment. It displays a list of PC games, their normal prices, sale prices, and the stores where they are available.

The application identifies discounted games and allows users to search for games by title.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git and GitHub

## Features

- Displays 8 PC games.
- Shows each game's title, store, normal price, and sale price.
- Displays an **ON SALE** label for discounted games.
- Calculates discount percentages.
- Identifies the cheapest game based on its sale price.
- Supports case-insensitive game title searches.
- Updates search results as the user types.

## Project Structure

```text
pc-game-deals/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser such as Microsoft Edge or Google Chrome.
4. Use the search box to search for games by title.

The application runs locally in the browser and does not require a database or additional framework.

## Game Data

The application uses the eight games provided in the assessment. All prices are displayed in South African Rand (R).

## Assumptions

- A game is considered on sale when its sale price is lower than its normal price.
- The cheapest game is determined using the sale price.
- Search is case-insensitive.
- The application uses the game data supplied in the assessment.

## Future Improvements

- Add an option to filter games that are on sale.
- Integrate the CheapShark API for live game deals.
- Add more games and supported stores.
- Improve the search and filtering functionality.

## Author

Developed as part of the Silvertree Education Entry Assessment.
