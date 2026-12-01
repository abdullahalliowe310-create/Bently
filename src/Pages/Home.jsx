import { useState } from 'react'
import ComingSoon from '../Component/ComingSoon'
import Slider from '../Component/Slider'
import NewUpdates from '../Component/NewUpdates'


function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <Slider />
      <NewUpdates />
      <ComingSoon/>
      
   
    </>
  )
}

export default Home
