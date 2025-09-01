// src/components/player.js
//importing necessary modules
import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import PropTypes from 'prop-types'; 


//defining the player component to display player information
const player = ({
  img,
  name,
  position,
  team,
  nationality,
  age,
  jerseyNumber
}) => {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item>{position}</ListGroup.Item>
        <ListGroup.Item>{team}</ListGroup.Item>
        <ListGroup.Item>{nationality}</ListGroup.Item>
        <ListGroup.Item>{age}</ListGroup.Item>
        <ListGroup.Item>{jerseyNumber}</ListGroup.Item>
      </ListGroup>
    </Card>
  )
}


//setting default props in case some props are not passed
player.defaultProps = {
  img: 'unavailable',
  name: 'unavailable',
  position: 'unavailable',
  team: 'unavailable',
  nationality: 'unavailable',
  age: 'unavailable',
  jerseyNumber: 'unavailable'
};
//defining prop types for type checking
player.propTypes = {
  img: PropTypes.string,
  name: PropTypes.string,
  position: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  age: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  jerseyNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

export default player;