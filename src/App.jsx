
import './App.css'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Header from './components/Header'
import Footers from './components/Footers'

function App() {
  
  return (
    <>
    <Header/>
<Routes>
  <Route path='/About' element={<About/>}/>
  <Route path='/Contact' element={<Contact/>}/>
  <Route path='/' element={<Home/>}/>
   <Route path='/Projects' element={<Projects/>}/>
   <Route path='*' element={<Projects/>}/>
</Routes>
<Footers/>
    </> 
  )
}

export default App
