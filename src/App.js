import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import Home2 from './components/screens/Home2'
import Header from './components/screens/Header';
import SignupScreen from './components/screens/SignupScreen';
import Footer from './components/screens/Footer'
import ProductDetailScr from './components/screens/ProductDetailScr';

// import ClothList from './components/screens/ClothList'


export default function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <main>
          <Container>
            <Routes>
              <Route path="/" element={<Home2 />} />
            </Routes>

            <Routes>
              <Route path="/my-cart" element={<ProductDetailScr/>} />
            </Routes>

            <Routes>
              <Route path="/signup" element={<SignupScreen/>} />
            </Routes>

            {/* <Routes>
              <Route path="/signup" element={<SignupScreen />} />
            </Routes>

            <Routes>
              <Route path="/login" element={<LoginScreen />} />
            </Routes> */}
          </Container>
        </main>
      <Footer/>
      </BrowserRouter>





    </>

  )
}
