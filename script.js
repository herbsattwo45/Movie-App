// Replace with your OMDb API key
const API_KEY = "6afef801";  

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const movieContainer = document.getElementById("movieContainer");

// Search button click
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  fetchMovies(query);
});

// Enter key trigger
searchInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});

// Fetch movies from OMDb API
async function fetchMovies(query) {
  if (!query) {
    alert("Please enter a movie name!");
    return;
  }

  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
      displayMovies(data.Search);
    } else {
      movieContainer.innerHTML = `<p>No results found.</p>`;
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    movieContainer.innerHTML = `<p>Something went wrong. Please try again.</p>`;
  }
}

// Display results as cards
function displayMovies(movies) {
  movieContainer.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;

    movieContainer.appendChild(card);
  });
}
