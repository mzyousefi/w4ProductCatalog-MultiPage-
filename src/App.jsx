import { useEffect, useState } from 'react'
import { Routes, Route } from "react-router-dom";

import './App.css'
import './assets/style.css'
import ProductsList from './Page/products/ProductsList';
import Layout from './components/Layout';
import ProductDetails from './Page/products/ProductDetails';
import NotFound from './Page/NotFound';
import Home from './Page/Home';
// import SelectInput from './components/SelectInput';


function App() {
  


  useEffect(() => {

  }, []);

  return (
    <Routes>
      <Route  element={<Layout/>}>
        <Route path='/' element={<Home />} />
        <Route path="/products" element={<ProductsList />} />
        <Route path="/product-details/:id" element={<ProductDetails />} />
        <Route path="/not-fount" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
