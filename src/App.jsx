import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import AddProduct from './components/AddProduct'
import Product from './pages/Product'

function App() { 
 

  return (
    <>
 <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/add' element={<AddProduct/>}/>
    <Route path='/product' element={<Product/>}/>

 </Routes>


    </>
  )
}

export default App
