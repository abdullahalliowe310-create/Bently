import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import BrandCard from './BrandCard';

const NewUpdates = () => {


const car = [
  { id: 1, 
    name: "Bentley Continental GT",
    rating: " #16",
    poster: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=900&fit=crop"
  },

  { id: 2, 
    title: "Bentley Flying Spur",
    rating: " #16",
    poster: "https://images.unsplash.com/photo-1506610654-064fbba4780c?w=600&h=900&fit=crop"
  },

  { id: 3, 
    title: "Bentley Bentayga",
    rating: " #8",
    poster: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=900&fit=crop"
  },

  { id: 4, 
    title: "Bentley Continental GTC",
    rating: " #14",
    poster: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=600&h=900&fit=crop"
  },

    { id: 4, 
    title: "Bentley Brooklands",
    rating: " #41",
    poster: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=900&fit=crop"
  },
    { id: 4, 
    title: "Bentley Azure",
    rating: " #6",
    poster: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=600&h=900&fit=crop"
  },
    { id: 4, 
    title: "Bentley Arnage",
    rating: " #4",
    poster: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=600&h=900&fit=crop"
  },
    { id: 4, 
    title: "Bentley Turbo R",
    rating: " #4",
    poster: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600&h=900&fit=crop"
  },
    { id: 4, 
    title: "Bentley Arnage",
    rating: " #4",
    poster: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=900&fit=crop"
  },
   { id: 4, 
    title: "Bentley Azure",
    rating: " #6",
    poster: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=600&h=900&fit=crop"
  },
   { id: 2, 
    title: "Bentley Flying Spur",
    rating: " #16",
    poster: "https://images.unsplash.com/photo-1506610654-064fbba4780c?w=600&h=900&fit=crop"
  },
   { id: 1, 
    name: "Bentley Continental GT",
    rating: " #16",
    poster: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=900&fit=crop"
  },

]




  return (
    <div>
        <section className='now-showing bg-black text-white py-5 px-0'>
          <Container>
<div>
  <p>Experience the Magik</p>
  <h2 className='miki'>New Updates</h2>
</div>





      <Row>
        {car.map((car) => (

          <Col lg={3} key={car.id}>
            
            <BrandCard car={car}/>
          </Col>
        ))
}
      </Row>
    </Container>




        </section>
    </div>
  )
}

export default NewUpdates