import './App.css'
//import { useState } from 'react';
//import Header from './components/Header';
//import PlayerCard from './components/PlayerCard';
import { Routes, Route, NavLink } from "react-router-dom";
import { House, User, Users, Swords } from 'lucide-react'

function Home() {
  return (
    <main className="home">
      <h2 className="slogan">Improve your skill by tracking stats</h2>
    </main>
  )
}

function Profile() {
  return (
    <>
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

function App() {

  //const [player, setPlayer] = useState(null);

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
      </Routes>
    </>
  )
}

export default App
