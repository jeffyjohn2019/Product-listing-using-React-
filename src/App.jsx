import { useState } from 'react'
import './App.css'
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import ProductList from "./pages/ProductList";

function App() {

  return (
    <>
      <Navbar />
      <Header />
      <ProductList />
    </>
  )
}

export default App
