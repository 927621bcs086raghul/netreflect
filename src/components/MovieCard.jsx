import React from 'react';

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <div className="movie-card-overlay">
        <div className="movie-title">{movie.title}</div>
        <div className="movie-genre">{movie.genre}</div>
      </div>
    </div>
  );
};

export default MovieCard;