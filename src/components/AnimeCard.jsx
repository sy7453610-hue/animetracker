const AnimeCard = ({ anime }) => {
  return (
    <div className="card">
      <img src={anime.images.jpg.image_url} alt={anime.title} />
      <h3>{anime.title}</h3>
      <p>⭐ {anime.score || "N/A"}</p>
    </div>
  );
};

export default AnimeCard;