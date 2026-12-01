import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';

const BrandCard = ({ car }) => {
  return (
    <Card className='car-card position-relative border-0'>

      {/* Movie Poster */}
      <Card.Img variant="top" src={car.poster} alt='{car.title}'/>

      {/* Top-right age rating badge */}
      <Badge bg="dark" className='car-rating position-absolute top-0 end-0 m-2 p-3'>{car.rating}</Badge>

      {/* overlay badge */}
      <div className='car-overlay'>

<div className='text-center'>
        <Button variant='danger' size='sm'>
          <span>▶</span>Check Out
        </Button>
</div>

<div className='over text-center'>
<div className=' text-white h-100 mt-2'>
  
  {/* Movie Title */}
  <Card.Title>{car.title}</Card.Title>
  
  
  {/* Duration and Rating now */}
  <div className='channel'>
    <span>{car.duration}</span>World Ratings |  
    <span>{car.rating}</span>
  </div>
  
  <div className='text-center border-top border-secondary mt-2 py-3'>
  {/* Buy Tickets */}
  <div className='buy'>
    {/* <button>Buy Cars</button> */}
  </div>

  <div>
  {/* More Info */}
  <a href="">More Info ➔</a>
  </div>
  </div>
  
</div>
</div>
      </div>
    </Card>

    
  )
}

export default BrandCard