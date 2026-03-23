import MediaCard from "./MediaCard";

function MediaList({ title, items }) {
  return (
    <div className="media-list">
      <h2>{title}</h2>
      {items && items.length > 0 ? (
        items.map((item) => <MediaCard key={item.id} {...item} />)
      ) : (
        <p>No data</p>
      )}
    </div>
  );
}

export default MediaList;
