function MediaCard({ title, cover, rating, type }) {
  return (
    <div className="media-card">
      <img src={cover} alt={title} />
      <p>{title}</p>
      <p>{rating}</p>
      <p>{type}</p>
    </div>
  );
}

export default MediaCard;
