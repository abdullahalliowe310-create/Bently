import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Header from './Component/Header'
import Footer from './Component/Footer'
import About from './Pages/About'
import Discovers from './Pages/Discovers'
import Showtimes from './Pages/Showtimes'
import MyAccount from './Pages/MyAccount'
import MyBooking from './Pages/MyBooking'
import Services from './Pages/Services'
import Luxury from './Pages/Luxury'
import Cancellation from './Pages/Cancellation'
import NewUpdates from './Component/NewUpdates'
import ComingSoon from './Component/ComingSoon'
import Vehicles from './Pages/Vehicles'
import Booking from './Pages/Booking'
import HelpCenter from './Pages/HelpCenter'
import Contact from './Pages/Contact'
import Faqs from './Pages/Faqs'


const App = () => {
  return (
   <BrowserRouter>
   <Header />
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/About' element={<About />} />
    <Route path='/mili' element={<Discovers />} />
    <Route path='/miki' element={<Showtimes />} />
    <Route path='/nana' element={<MyAccount />} />
    <Route path='/nano' element={<MyBooking />} />
    <Route path='/nini' element={<Services />} />
    <Route path='/kini' element={<Luxury />} />
    <Route path='/lie' element={<Cancellation />} />
    <Route path='/nibo' element={<NewUpdates />} />
    <Route path='/okay' element={<ComingSoon />} />
    <Route path='/calm' element={<Location />} />
    <Route path='/down' element={<Vehicles />} />
    <Route path='/book' element={<Booking />} />
    <Route path='/help' element={<HelpCenter />} />
    <Route path='/contact' element={<Contact />} />
    <Route path='/faqs' element={<Faqs />} />
    

   </Routes>
   <Footer />
   </BrowserRouter>
  )
}

export default App