import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import 'bootstrap-icons/font/bootstrap-icons.css'; // คุณสามารถใช้ SVG icons แทนได้ตามโค้ด Header ที่ปรับแก้ไป
import Home from './pages/Home';
import About from './pages/About';
import CardDetail from './pages/CardDetail';
import NotFound from './pages/NotFound';
import Collection from './pages/Collection';

const App = () => {
  return (
    <>
      <Router>
        <div className='flex flex-col min-h-screen'>
          <Header />

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/featured-vendors' element={<Collection />} /> {/* ปรับ Path ให้ตรงกับเมนูใน Header */}
            <Route path='/about' element={<About />} />
            <Route path='/food/:id' element={<CardDetail />} /> {/* ปรับ Path ให้สื่อถึงอาหาร */}
            <Route path='*' element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </>
  );
};

export default App;