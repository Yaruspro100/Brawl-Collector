import { useState } from "react";

function Header(props) {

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
      <header className="header">
        <form onSubmit={handleSubmit}>
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            type="text"
            placeholder="Write your tag..."
          />
          <button type="submit">Submit</button>
        </form>
      </header>
    </>
  )
}

export default Header;
