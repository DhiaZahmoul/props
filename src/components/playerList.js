import React from 'react'
import Player from './player'
import { players } from '../players'
const PlayerList = () => {
  return (
    <div>
      {players.map(player => (
        <Player key={player.id} img={player.img} name={player.name} position={player.position} team={player.team} nationality={player.nationality} age={player.age} jerseyNumber={player.jerseyNumber} />
      ))}
    </div>
  )
}

export default PlayerList;