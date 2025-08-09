import React from 'react';
import { ConfigProvider } from 'antd';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MovieRow from '../components/MovieRow';
import '../styles/netrelect.css';
import movie1 from '../assets/movie1.jpg';
import movie2 from '../assets/movie2.jpg';
import movie3 from '../assets/movie3.jpg';
import movie4 from '../assets/movie4.jpg';

const Index = () => {
  // Sample movie data
  const trendingMovies = [
    { title: 'Neon Nights', genre: 'Action • Thriller', image: movie1 },
    { title: 'Dragon\'s Quest', genre: 'Fantasy • Adventure', image: movie2 },
    { title: 'Love in Paris', genre: 'Romance • Comedy', image: movie3 },
    { title: 'Space Odyssey 2024', genre: 'Sci-Fi • Drama', image: movie4 },
    { title: 'Neon Nights', genre: 'Action • Thriller', image: movie1 },
    { title: 'Dragon\'s Quest', genre: 'Fantasy • Adventure', image: movie2 },
  ];

  const newReleases = [
    { title: 'Space Odyssey 2024', genre: 'Sci-Fi • Drama', image: movie4 },
    { title: 'Love in Paris', genre: 'Romance • Comedy', image: movie3 },
    { title: 'Neon Nights', genre: 'Action • Thriller', image: movie1 },
    { title: 'Dragon\'s Quest', genre: 'Fantasy • Adventure', image: movie2 },
    { title: 'Space Odyssey 2024', genre: 'Sci-Fi • Drama', image: movie4 },
    { title: 'Love in Paris', genre: 'Romance • Comedy', image: movie3 },
  ];

  const topRated = [
    { title: 'Dragon\'s Quest', genre: 'Fantasy • Adventure', image: movie2 },
    { title: 'Neon Nights', genre: 'Action • Thriller', image: movie1 },
    { title: 'Space Odyssey 2024', genre: 'Sci-Fi • Drama', image: movie4 },
    { title: 'Love in Paris', genre: 'Romance • Comedy', image: movie3 },
    { title: 'Dragon\'s Quest', genre: 'Fantasy • Adventure', image: movie2 },
    { title: 'Neon Nights', genre: 'Action • Thriller', image: movie1 },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#e50914',
          colorBgBase: '#000',
          colorTextBase: '#fff',
        },
      }}
    >
      <div className="netrelect-app">
        <Header />
        <HeroSection />
        <div className="content-section">
          <MovieRow title="Trending Now" movies={trendingMovies} />
          <MovieRow title="New Releases" movies={newReleases} />
          <MovieRow title="Top Rated" movies={topRated} />
          <MovieRow title="Continue Watching" movies={trendingMovies} />
        </div>
      </div>
    </ConfigProvider>
  );
};

export default Index;