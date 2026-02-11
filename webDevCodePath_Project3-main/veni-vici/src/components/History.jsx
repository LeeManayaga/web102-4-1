const History = ({ history, onClear }) => {
  return (
    <div className="history-container">
      <div className="history-header">
        <div>
          <h2>🎞️ Your Discovery History 🎞️</h2>
          <p className="movie-count">
            You've discovered {history.length} movies! 
          </p>
        </div>
        {history.length > 0 && (
          <button className="clear-history-btn" onClick={onClear}>
            Clear History 🗑️
          </button>
        )}
      </div>

      
      {history.length === 0 ? (
        <p>No movies discovered yet. Start exploring!</p>
      ) : (
        <div className="history-list">
          {history.map((movie, index) => (
            <div key={index} className="history-item">
              {movie.poster_path ? (
                <img 
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                  className="history-poster"
                />
              ) : (
                <div className="history-no-poster">🎬</div>
              )}
              <div className="history-info">
                <h4>{movie.title}</h4>
                <p>⭐ {movie.vote_average}/10</p>
                <p>📅 {movie.year}</p>
                <p>🎭 {movie.genres.join(", ")}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;