
import {
  ArrowDropDown,
  AccountCircle,
  Search,
} from '@mui/icons-material';
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { logoutCall } from '../authContext/apiCalls';
import { AuthContext } from '../authContext/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const { dispatch } = useContext(AuthContext);
  const navigate = useNavigate();

  window.onscroll = () => {
    setIsScrolled(window.pageYOffset === 0 ? false : true);
  };

  const handleSearch = async (value) => {
    setSearchTerm(value);

    if (!value.trim()) {
      setMovies([]);
      setShowResults(false);
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem('user'));

      const res = await axios.get(
        `/movies/search?title=${encodeURIComponent(value)}`,
        {
          headers: {
            token: 'Bearer ' + user.accessToken,
          },
        }
      );

      setMovies(res.data);
      setShowResults(true);
    } catch (err) {
      console.log('Search error:', err);
    }
  };

  const openMovie = async (movie) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));

      const res = await axios.get('/movies/find/' + movie._id, {
        headers: {
          token: 'Bearer ' + user.accessToken,
        },
      });

      setShowResults(false);
      setSearchTerm('');
      navigate('/watch', { state: { movie: res.data } });
    } catch (err) {
      console.log('Movie error:', err);
    }
  };

  return (
    <div className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className='container'>
        <div className='left'>
          <Link to='/'>
            <span className='myflix-logo'>
              MY<span>FLIX</span>
            </span>
          </Link>

          <Link to='/' className='link'>
            <span>Home</span>
          </Link>

          <Link to='/series' className='link'>
            <span className='navbarmainLinks'>TV Shows</span>
          </Link>

          <Link to='/movies' className='link'>
            <span className='navbarmainLinks'>Movies</span>
          </Link>
        </div>

        <div className='right'>
          <div className='search'>
            <Search className='searchIcon' />
            <input
              type='text'
              placeholder='Search movies...'
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />

            {showResults && (
              <div className='searchResults'>
                {movies.length > 0 ? (
                  movies.map((movie) => (
                    <div
                      className='searchResultItem'
                      key={movie._id}
                      onClick={() => openMovie(movie)}
                    >
                      <img
                        src={movie.imageSmall || '/images/myflix-poster.jpg'}
                        alt={movie.title}
                      />
                      <span>{movie.title}</span>
                    </div>
                  ))
                ) : (
                  <div className='noResults'>No movies found</div>
                )}
              </div>
            )}
          </div>

          <span className='icon pfpicon'>
            <AccountCircle className='profile-avatar' />
            <ArrowDropDown className='dropdown' />

            <div className='options'>
              {JSON.parse(localStorage.getItem('user')).isAdmin && (
                <span className='opt'>
                  <a
                    href='https://netflix-admin-dashboard.herokuapp.com/'
                    target='_blank'
                    rel='noreferrer'
                  >
                    Admin Dashboard
                  </a>
                </span>
              )}

              <span className='opt' onClick={() => logoutCall(dispatch)}>
                Sign out of MyFlix
              </span>
            </div>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
