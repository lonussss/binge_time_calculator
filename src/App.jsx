import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TrendingShows from './components/TrendingShows'

const TMDB_ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [shows, setShows] = useState([]);
  const [selectedShows, setSelectedShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  
  const searchShows = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setSearchPerformed(true);

    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/search/tv?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(searchQuery)}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch shows. Check your API key!');
      }

      const data = await response.json();
      setShows(data.results.slice(0, 10)); // Limit to 10 results
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchShowDetails = async (showId) => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/tv/${showId}?api_key=${TMDB_API_KEY}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch show details');
      }

      return await response.json();
    } catch (err) {
      console.error('Error fetching show details:', err);
      return null;
    }
  };

  const addShow = async (show) => {
    // Check if already added
    if (selectedShows.some(s => s.id === show.id)) {
      return;
    }

    const details = await fetchShowDetails(show.id);
    
    if (details) {
      const totalEpisodes = details.number_of_episodes || 0;
      const avgRuntime = details.episode_run_time?.[0] || 45; // Default to 45 min if not available
      const totalMinutes = totalEpisodes * avgRuntime;

      setSelectedShows([...selectedShows, {
        id: show.id,
        name: show.name,
        poster: show.poster_path,
        totalEpisodes,
        avgRuntime,
        totalMinutes,
        seasons: details.number_of_seasons || 0
      }]);
    }
  };

  const removeShow = (showId) => {
    setSelectedShows(selectedShows.filter(s => s.id !== showId));
  };

  const calculateTotalTime = () => {
    const totalMinutes = selectedShows.reduce((sum, show) => sum + show.totalMinutes, 0);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;

    return { totalMinutes, days, hours, minutes };
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchShows();
    }
  };

  const totalTime = calculateTotalTime();

  return (
    <div className="app">
      <header className="header">
        <h1> Binge Time Calculator</h1>
        <p className="subtitle">Find out exactly how much of your life you'll dedicate to that show</p>
      </header>

      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for a TV show..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="search-input"
          />
          <button onClick={searchShows} className="search-button">
            Search
          </button>
        </div>

        {loading && <div className="loading">Searching for shows...</div>}
        {error && <div className="error">⚠️ {error}</div>}

        {searchPerformed && !loading && shows.length === 0 && !error && (
          <div className="no-results">No shows found. Try a different search!</div>
        )}

        {/* Show trending shows when no search has been performed */}
          {!searchPerformed && (
           <TrendingShows onAddShow={addShow} selectedShows={selectedShows} />
        )}

        {shows.length > 0 && (
          <div className="search-results">
            <h3>Search Results:</h3>
            <div className="shows-grid">
              {shows.map((show) => (
                <div key={show.id} className="show-card">
                  {show.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${show.poster_path}`}
                      alt={show.name}
                      className="show-poster"
                    />
                  ) : (
                    <div className="no-poster">No Image</div>
                  )}
                  <div className="show-info">
                    <h4>{show.name}</h4>
                    <p className="show-year">
                      {show.first_air_date ? new Date(show.first_air_date).getFullYear() : 'N/A'}
                    </p>
                    <button
                      onClick={() => addShow(show)}
                      className="add-button"
                      disabled={selectedShows.some(s => s.id === show.id)}
                    >
                      {selectedShows.some(s => s.id === show.id) ? '✓ Added' : '+ Add to List'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedShows.length > 0 && (
        <div className="binge-list">
          <h2>Your Binge List</h2>
          <div className="selected-shows">
            {selectedShows.map((show) => (
              <div key={show.id} className="selected-show">
                <div className="selected-show-info">
                  <h4>{show.name}</h4>
                  <p className="show-stats">
                    {show.seasons} Season{show.seasons !== 1 ? 's' : ''} • {show.totalEpisodes} Episodes • 
                    {Math.floor(show.totalMinutes / 60)}h {show.totalMinutes % 60}m
                  </p>
                </div>
                <button onClick={() => removeShow(show.id)} className="remove-button">
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="total-time">
            <h2>Total Binge Time</h2>
            <div className="time-display">
              {totalTime.days > 0 && (
                <div className="time-unit">
                  <span className="time-value">{totalTime.days}</span>
                  <span className="time-label">day{totalTime.days !== 1 ? 's' : ''}</span>
                </div>
              )}
              <div className="time-unit">
                <span className="time-value">{totalTime.hours}</span>
                <span className="time-label">hour{totalTime.hours !== 1 ? 's' : ''}</span>
              </div>
              <div className="time-unit">
                <span className="time-value">{totalTime.minutes}</span>
                <span className="time-label">min</span>
              </div>
            </div>
            <p className="fun-fact">
              {totalTime.totalMinutes >= 1440 
                ? `That's ${(totalTime.totalMinutes / 1440).toFixed(1)} days of your life! 🍿`
                : totalTime.totalMinutes >= 720
                ? "That's half a day of pure entertainment! 🎬"
                : "A manageable binge session! 📺"}
            </p>
          </div>
        </div>
      )}

      {selectedShows.length === 0 && (
        <div className="empty-state">
          <p>🎬 Search for shows and add them to calculate your total binge time!</p>
        </div>
      )}
    </div>
  );
}

export default App;
