// Set up event listener for when the user selects a genre
document.getElementById("genre").addEventListener("change", function() {
  // Get the selected genre
  const selectedGenre = document.getElementById("genre").value;

  // Add movies to the movieList directly for each genre (no separate arrays)
  const movieList = [];
  if (selectedGenre === "Comedy") {
    movieList.push("Groundhog Day", "The Grand Budapest Hotel", "Superbad", "The Nice Guys");
  } else if (selectedGenre === "Action") {
    movieList.push("Mad Max: Fury Road", "John Wick", "Die Hard", "The Dark Knight");
  } else if (selectedGenre === "Drama") {
    movieList.push("The Shawshank Redemption", "Forrest Gump", "Moonlight", "Parasite");
  } else if (selectedGenre === "Sci-Fi") {
    movieList.push("Blade Runner 2049", "Inception", "The Matrix", "Interstellar");
  }

  // Display the list of movies on the page
  document.getElementById("movieRecommendations").innerText = `Enjoy: !`;
});
