import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import AddProduct from './components/AddProduct'

function App() { 
 

  return (
    <>
 <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/add' element={<AddProduct/>}/>

 </Routes>


    </>
  )
}

export default App
