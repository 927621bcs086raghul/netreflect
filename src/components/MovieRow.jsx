import React from 'react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies }) => {
  return (
    <div className="movie-row">
      <h2 className="section-title">{title}</h2>
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieRow;