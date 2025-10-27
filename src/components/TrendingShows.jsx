import { useState, useEffect } from 'react';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

function TrendingShows({ onAddShow, selectedShows }) {
  const [trendingShows, setTrendingShows] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect to fetch trending shows on component mount
  useEffect(() => {
    const fetchTrendingShows = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${TMDB_BASE_URL}/trending/tv/week?api_key=${TMDB_API_KEY}`
        );
        
        if (response.ok) {
          const data = await response.json();
          setTrendingShows(data.results.slice(0, 10));
        }
      } catch (err) {
        console.error('Error fetching trending shows:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingShows();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
    return <div className="loading">Loading trending shows...</div>;
  }

  if (trendingShows.length === 0) {
    return null;
  }

  return (
    <div className="search-results">
      <h3>🔥 Trending This Week:</h3>
      <div className="shows-grid">
        {trendingShows.map((show) => (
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
                onClick={() => onAddShow(show)}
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
  );
}

export default TrendingShows;