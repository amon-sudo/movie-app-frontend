
import './css/App.css'
import NavBar from './components/NavBar'

import Favourites from './Pages/Favourites'
import Home from './Pages/Home'
import {Routes, Route} from "react-router-dom"
import { MovieProvider } from './contexts/MovieContext'
function App() {


  return (
    <>
<MovieProvider><NavBar/>
        <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/Favourites' element={<Favourites />}></Route>
        </Routes>
     </main>
  </MovieProvider>
  
   
    </>
  )
}

export default App
