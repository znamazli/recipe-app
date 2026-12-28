# Recipe App

A small full-stack app for saving recipes.
Built with Express, MongoDB Atlas (Mongoose) and plain HTML, CSS and JavaScript.

## Run

1. `npm install`
2. Create a `.env` file: `MONGO_URI=your_connection_string`
3. `node server.js`
4. Open http://localhost:3000

## API

- **GET** `/api/recipes`: list recipes
- **POST** `/api/recipes`: add a recipe
- **DELETE** `/api/recipes/:id`: delete a recipe