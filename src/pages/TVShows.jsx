import React from 'react';
import { Layout, Typography, Row, Col, Card } from 'antd';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MovieRow from '../components/MovieRow';
import '../styles/netrelect.css';

const { Content } = Layout;
const { Title } = Typography;

const TVShows = () => {
  const tvShowsData = [
    {
      title: "Trending TV Shows",
      movies: [
        { title: "Stranger Things", genre: "Sci-Fi", image: "/src/assets/movie1.jpg" },
        { title: "The Crown", genre: "Drama", image: "/src/assets/movie2.jpg" },
        { title: "Breaking Bad", genre: "Crime", image: "/src/assets/movie3.jpg" },
        { title: "Game of Thrones", genre: "Fantasy", image: "/src/assets/movie4.jpg" },
        { title: "The Office", genre: "Comedy", image: "/src/assets/movie1.jpg" },
        { title: "Friends", genre: "Comedy", image: "/src/assets/movie2.jpg" }
      ]
    },
    {
      title: "Popular Drama Series",
      movies: [
        { title: "House of Cards", genre: "Political Drama", image: "/src/assets/movie3.jpg" },
        { title: "Mad Men", genre: "Period Drama", image: "/src/assets/movie4.jpg" },
        { title: "The Sopranos", genre: "Crime Drama", image: "/src/assets/movie1.jpg" },
        { title: "Lost", genre: "Mystery", image: "/src/assets/movie2.jpg" },
        { title: "Westworld", genre: "Sci-Fi", image: "/src/assets/movie3.jpg" },
        { title: "True Detective", genre: "Crime", image: "/src/assets/movie4.jpg" }
      ]
    },
    {
      title: "Comedy Series",
      movies: [
        { title: "Brooklyn Nine-Nine", genre: "Comedy", image: "/src/assets/movie1.jpg" },
        { title: "Parks and Recreation", genre: "Comedy", image: "/src/assets/movie2.jpg" },
        { title: "The Big Bang Theory", genre: "Sitcom", image: "/src/assets/movie3.jpg" },
        { title: "How I Met Your Mother", genre: "Comedy", image: "/src/assets/movie4.jpg" },
        { title: "Modern Family", genre: "Comedy", image: "/src/assets/movie1.jpg" },
        { title: "Arrested Development", genre: "Comedy", image: "/src/assets/movie2.jpg" }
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
              TV Shows
            </Title>
            <Title level={4} style={{ color: 'white', fontWeight: 'normal' }}>
              Discover amazing TV series from around the world. Binge-watch your favorites or find your next obsession.
            </Title>
          </div>
        </div>
        
        <div className="content-section">
          {tvShowsData.map((section, index) => (
            <MovieRow key={index} title={section.title} movies={section.movies} />
          ))}
        </div>
      </Content>
    </Layout>
  );
};

export default TVShows;