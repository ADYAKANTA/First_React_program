import React from 'react'
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Home from './component/Home';
import About from './component/About';
import Contact from './component/Contact';
import Header from './component/Header';
import Usestate from './component/Usestate';
import Form from './component/Form';
import UseEffect from './component/UseEffect';
import StoredData from './component/StoreData';
import UseCallback from './component/UseCallback';



function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/usestate" element={<Usestate />} />
          <Route path="/form" element={<Form />} />
          <Route path="/useeffect" element={<UseEffect />} />
          <Route path="/storedata" element={<StoredData />} />
          <Route path="/UseCallBack" element={<UseCallback />} />
          
          

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App