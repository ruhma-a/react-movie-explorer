# Little Movie Explorer 🍂 (React Movie API Explorer)

## Description
Created for Assignment 4 of my Web Development course, this is a lightweight React web application built with Vite that uses Axios to fetch and display movie data from the TMDB API. Based on the "API Demo Project" lesson plan, this application allows users to view popular movies and search for specific titles within a cozy, relaxing interface.

## Live Demo
This project is currently deployed and hosted on Vercel. You can view and interact with the live application here:
[React Movie API Explorer - Live Demo](https://react-movie-api-explorer.vercel.app/)

## Features
This project implements the core API functionalities and other project requirements:
* **Live Search:** Includes a working search functionality and form to query the database.
* **Empty State Handling:** Shows a custom empty state message (e.g., “No results for ‘xyz’”) when a search returns nothing.
* **Movie Detail View:** Features a clickable modal that displays the movie's overview description directly from the API data.
* **Pagination Integration:** Includes a "Load more" button that utilizes TMDB’s `page` parameter to fetch additional movies.
* **Mobile Accessibility:** Built with smart CSS Grid modifications to automatically resize and organize the movie cards for mobile screens.

## Technologies Used
* React (scaffolded via Vite)
* Axios (for fetching data and aborting requests)
* The Movie Database (TMDB) API
* Vanilla CSS (CSS Grid)

## How the Token Stays Private
The browser never talks to TMDB directly. It calls `/api/movies`, a small Vercel server function in `movie-explorer/api/movies.js`, which adds the token and returns the movies. On Vercel, the token is set as an environment variable named `TMDB_TOKEN`.

## Local Setup
To run this project on your own machine:
1. Clone this repository to your local environment.
2. Go to the `movie-explorer` folder and run `npm install`.
3. Log in to your TMDB account and request an API Read Access Token.
4. Create a `.env` file in the `movie-explorer` folder. 
5. Secure your token inside the `.env` file using this exact format: `TMDB_TOKEN=your_token_here`. Do not add a `VITE_` prefix, because that would put the token in the public site code.
6. Start the local development server (typically using `npm run dev`).
