import { useState } from "react";
import { searchAnime } from "../services/api";
import AnimeCard from "../components/AnimeCard";

const Home = () => {
  const [query, setQuery] = useState("");
  const [animeList, setAnimeList] = useState([]);

  const handleSearch = async () => {
    if (!query) return;
    const data = await searchAnime(query);
    setAnimeList(data);
  };

  return (
    <div className="container">
      <h1>Anime Tracker 🎬</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="grid">
        {animeList.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </div>
  );
};

export default Home;