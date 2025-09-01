// src/App.js
//importing necessary modules
import React from 'react'
import PlayerList from './components/playerList';
import './App.css';
//defining the main App component
function App() {
  return (
    <div className="App">
      <PlayerList />
    </div>
  );
}

export default App;
