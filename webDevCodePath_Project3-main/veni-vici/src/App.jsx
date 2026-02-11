import { useState } from 'react'
import './App.css'
import History from './components/History'


const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function App() {
  const [currentMovie, setCurrentMovie] = useState(null);
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);

  // Genre mapping - TMDB uses IDs for genres
  const genreMap = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Science Fiction",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western"
  };

  const discoverMovie = async () => {
  let movieFound = false;
  let attempts = 0;
  const maxAttempts = 50; // Prevent infinite loops
  
  while (!movieFound && attempts < maxAttempts) {
    const randomPage = Math.floor(Math.random() * 500) + 1;
    
    const query = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${randomPage}`;
    
    const response = await fetch(query);
    const json = await response.json();
    
    const moviesWithPosters = json.results.filter(movie => movie.poster_path !== null);
    
    if (moviesWithPosters.length === 0) {
      attempts++;
      continue;
    }
    
    const randomMovie = moviesWithPosters[Math.floor(Math.random() * moviesWithPosters.length)];
    
    const genres = randomMovie.genre_ids.map(id => genreMap[id]);
    randomMovie.genres = genres;

    // Extract release year
    const releaseYear = randomMovie.release_date ? randomMovie.release_date.split('-')[0] : 'Unknown';
    randomMovie.year = releaseYear;

    // Get language name
    const languageMap = {
      'en': 'English',
      'es': 'Spanish',
      'fr': 'French',
      'de': 'German',
      'it': 'Italian',
      'ja': 'Japanese',
      'ko': 'Korean',
      'zh': 'Chinese',
      'hi': 'Hindi',
      'pt': 'Portuguese',
      'ru': 'Russian',
    };
    randomMovie.language = languageMap[randomMovie.original_language] || randomMovie.original_language;
    
    // Check if this movie is banned
    if (!isBanned(randomMovie)) {
      setCurrentMovie(randomMovie);
      setHistory((prevHistory) => [...prevHistory, randomMovie]);
      console.log(randomMovie);
      movieFound = true;
    }
    
    attempts++;
  }
  
  if (!movieFound) {
    alert("Couldn't find a movie that isn't banned! Try removing some items from your ban list.");
  }
};

  // Add item to ban list
  const addToBanList = (attribute) => {
    if (!banList.includes(attribute)) {
      setBanList([...banList, attribute]);
    }
  };

  // Remove item from ban list
  const removeFromBanList = (attribute) => {
    setBanList(banList.filter(item => item !== attribute));
  };

  // Check if current movie has any banned attributes
const isBanned = (movie) => {
  // Check if any of the movie's genres are in the ban list
  const genreBanned = movie.genres.some(genre => banList.includes(genre));
  
  // Check if the year is banned
  const yearBanned = banList.includes(movie.year);
  
  // Check if the language is banned
  const languageBanned = banList.includes(movie.language);
  
  return genreBanned || yearBanned || languageBanned;
};

const clearHistory = () => {
  setHistory([]);
};

  return (
    <div className="app">
      <h1>Movie Discovery! 🎬</h1>
      
      <button onClick={discoverMovie}>
        🎲 Discover New Movie
      </button>

      {currentMovie && (
  <div className="movie-display">
    <h2>{currentMovie.title}</h2>
    
    {currentMovie.poster_path ? (
      <img 
        src={`https://image.tmdb.org/t/p/w500${currentMovie.poster_path}`}
        alt={currentMovie.title}
      />
    ) : (
      <div className="no-image">No poster available 🎬</div>
    )}
    
    <p><strong>Rating:</strong> {currentMovie.vote_average}/10</p>
    
    <div>
      <strong>Release Year:</strong>{" "}
      <button 
        className="attribute-button"
        onClick={() => addToBanList(currentMovie.year)}
      >
        {currentMovie.year}
      </button>
    </div>
    
    <div>
      <strong>Language:</strong>{" "}
      <button 
        className="attribute-button"
        onClick={() => addToBanList(currentMovie.language)}
      >
        {currentMovie.language}
      </button>
    </div>
    
    <div>
      <strong>Genres:</strong>{" "}
      {currentMovie.genres.map((genre, index) => (
        <button 
          key={index}
          className="attribute-button"
          onClick={() => addToBanList(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
    
    <p><strong>Overview:</strong> {currentMovie.overview}</p>
  </div>
)}
    <div className="ban-list-container">
      <h3>Ban List 🚫</h3>
      {banList.length === 0 ? (
        <p>Click on attributes you want to ban!</p>
      ) : (
        <div className="ban-list">
          {banList.map((item, index) => (
            <button
              key={index}
              className="ban-item"
              onClick={() => removeFromBanList(item)}
            >
              {item} ❌
            </button>
          ))}
        </div>
      )}
    </div>
    
    <History history={history} onClear={clearHistory} />

    </div>
  );
}

export default App
