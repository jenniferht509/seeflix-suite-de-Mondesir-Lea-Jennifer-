import MediaList from "../components/MediaList";
import movies from "../data/trending_movies";
import shows from "../data/top_shows";

function Media() {
  const allMedia = [...movies, ...shows];
  return <MediaList title="All Media" items={allMedia} />;
}

export default Media;
