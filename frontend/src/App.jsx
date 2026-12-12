import './styles/layout.css';
import './styles/home.css';
import './styles/profile.css';
import './styles/player-card.css';
import './styles/player-search.css';
import './styles/error-page.css';
import { useState, useEffect } from 'react';
import PlayerSearch from './components/PlayerSearch.jsx';
import PlayerCard from './components/PlayerCard';
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import { House, User, Users, Swords } from 'lucide-react'

function Home() {
  return (
    <main className="home">
      <h2 className="slogan">Improve your skill by tracking stats</h2>
    </main>
  )
}

function Profile() {

  const [player, setPlayer] = useState(null);
  const [brawlers, setBrawlers] = useState(null);

  useEffect(() => {
    async function loadBrawlers() {
      try {
        const res = await fetch('/brawlers');
        if (!res.ok) {
          setBrawlers(null);
          return;
        }
        const data = await res.json();
        setBrawlers(data);
      } catch {
        setBrawlers(null);
      }
    }
    loadBrawlers();
  }, []);

  return (
    <>
      <main className="profile">
        <PlayerSearch onPlayerLoader={setPlayer} />
        <PlayerCard player={player} brawlers={brawlers} />
      </main>
    </>
  )
}

function Clubs() {
  return (
    <>
    </>
  )
}

function Brawlers() {
  return (
    <>
    </>
  )
}

function NotFound() {
  return (
    <>
      <main className="error-page">
        <div className="big-404">404</div>
        <h2>Sorry! We cannot found this page</h2>
      </main>
    </>
  )
}

function App() {
  return (
    <>
      <div className="sidebar">
        <div className="logo">
          <NavLink to="/">
            <img src="/favicon.svg" alt="logo" width="40" height="40" />
            <h1>Brawl Collector</h1>
          </NavLink>
        </div>
        <nav className="navigation">
          <ul>
            <li><NavLink to="/"><House />Home</NavLink></li>
            <li><NavLink to="/profile"><User />Profile</NavLink></li>
            <li><NavLink to="/clubs"><Users />Clubs</NavLink></li>
            <li><NavLink to="/brawlers"><Swords />Brawlers</NavLink></li>
          </ul>
        </nav>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/brawlers" element={<Brawlers />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </>
  )
}

export default App
