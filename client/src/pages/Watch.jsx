import { ArrowBackOutlined } from '@mui/icons-material';
import { Link, useLocation, Navigate } from 'react-router-dom';
import React from 'react';
import './watch.scss';

function Watch() {
  const location = useLocation();
  const movie = location.state?.movie;

  if (!movie) {
    return <Navigate to='/' replace />;
  }

  return (
    <div className='watchPage'>
      <div className='watchNavbar'>
        <Link to='/'>
          <div className='back'>
            <ArrowBackOutlined />
            <span>Back to Home</span>
          </div>
        </Link>
      </div>

      <div className='movieDetails'>
        <div className='movieVideo'>
          {movie.trailer ? (
            <iframe
              src={movie.trailer}
              className='video'
              title={movie.title + ' trailer'}
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
            />
          ) : (
            <video
              src={movie.video}
              className='video'
              autoPlay
              controls
            />
          )}
        </div>

        <div className='movieInfo'>
          <h1>{movie.title}</h1>

          <div className='movieMeta'>
            {movie.year && <span>{movie.year}</span>}
            {movie.limit && <span>{movie.limit}+</span>}
            {movie.duration && <span>{movie.duration}</span>}
            {movie.genre && <span>{movie.genre}</span>}
            {movie.isSeries && <span>Series</span>}
          </div>

          <p>{movie.description || 'No description available.'}</p>
        </div>
      </div>
    </div>
  );
}

export default Watch;
