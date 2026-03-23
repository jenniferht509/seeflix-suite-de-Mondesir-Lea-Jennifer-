import MediaList from "../components/MediaList";
import movies from "../data/trending_movies";
import shows from "../data/top_shows";

function Home() {
  return (
    <div>
  
      <div className="hero">
        <h2>Discover the Best Movies</h2>
        <p>Watch trending movies and top TV shows</p>
        <button>Explore Now</button>
      </div>

    
      <div>
        <MediaList title="Movies" items={movies} />
        <MediaList title="Shows" items={shows} />
      </div>
    </div>
  );
}

export default Home;
