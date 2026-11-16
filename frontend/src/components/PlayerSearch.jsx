import { useState } from "react";
import { Search } from 'lucide-react'

function PlayerSearch(props) {

  const { onPlayerLoader } = props;

  const [tag, setTag] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch(`/player/${encodeURIComponent(tag)}`);
    const data = await res.json();
    onPlayerLoader(data);
  }

  return (
    <>
      <div className="player-search">
        <form onSubmit={handleSubmit} className="search-field">
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            type="text"
            placeholder="Write your tag..."
          />
          <button type="submit"><Search /></button>
        </form>
      </div>
    </>
  )
}

export default PlayerSearch;
