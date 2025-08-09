import React from 'react';
import { Layout, Typography, Row, Col, Card } from 'antd';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MovieRow from '../components/MovieRow';
import '../styles/netrelect.css';

const { Content } = Layout;
const { Title } = Typography;

const Movies = () => {
  const moviesData = [
    {
      title: "Trending Movies",
      movies: [
        { title: "The Dark Knight", genre: "Action", image: "/src/assets/movie1.jpg" },
        { title: "Inception", genre: "Sci-Fi", image: "/src/assets/movie2.jpg" },
        { title: "Pulp Fiction", genre: "Crime", image: "/src/assets/movie3.jpg" },
        { title: "The Godfather", genre: "Crime", image: "/src/assets/movie4.jpg" },
        { title: "Interstellar", genre: "Sci-Fi", image: "/src/assets/movie1.jpg" },
        { title: "The Matrix", genre: "Action", image: "/src/assets/movie2.jpg" }
      ]
    },
    {
      title: "Action & Adventure",
      movies: [
        { title: "John Wick", genre: "Action", image: "/src/assets/movie3.jpg" },
        { title: "Mad Max", genre: "Action", image: "/src/assets/movie4.jpg" },
        { title: "Die Hard", genre: "Action", image: "/src/assets/movie1.jpg" },
        { title: "Mission Impossible", genre: "Action", image: "/src/assets/movie2.jpg" },
        { title: "Fast & Furious", genre: "Action", image: "/src/assets/movie3.jpg" },
        { title: "Avengers", genre: "Superhero", image: "/src/assets/movie4.jpg" }
      ]
    },
    {
      title: "Drama & Romance",
      movies: [
        { title: "Titanic", genre: "Romance", image: "/src/assets/movie1.jpg" },
        { title: "The Notebook", genre: "Romance", image: "/src/assets/movie2.jpg" },
        { title: "Forrest Gump", genre: "Drama", image: "/src/assets/movie3.jpg" },
        { title: "A Star is Born", genre: "Drama", image: "/src/assets/movie4.jpg" },
        { title: "La La Land", genre: "Musical", image: "/src/assets/movie1.jpg" },
        { title: "Casablanca", genre: "Romance", image: "/src/assets/movie2.jpg" }
      ]
    }
  ];

  return (
    <Layout className="netrelect-layout">
      <Header />
      <Content>
        <div className="hero-section" style={{ 
          backgroundImage: `url(/src/assets/hero-banner.jpg)`,
          height: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '0 50px',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <div style={{ color: 'white', maxWidth: '500px' }}>
            <Title level={1} style={{ color: 'white', fontSize: '3rem' }}>
              Movies
            </Title>
            <Title level={4} style={{ color: 'white', fontWeight: 'normal' }}>
              Explore blockbuster movies, indie films, and timeless classics. Your next favorite film is just a click away.
            </Title>
          </div>
        </div>
        
        <div className="content-section">
          {moviesData.map((section, index) => (
            <MovieRow key={index} title={section.title} movies={section.movies} />
          ))}
        </div>
      </Content>
    </Layout>
  );
};

export default Movies;