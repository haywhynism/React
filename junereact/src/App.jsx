import {Routes, Route, Navigate} from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Nav from './components/Nav'
import Notfound from './pages/Notfound'
import Profile from './pages/Profile'
import Effect from './pages/Effect'
import Formik from './pages/Formik'

const App = () => {
  return (
    <>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/sp-contact' element={<Contact/>}></Route>
      <Route path='/contact' element={<Navigate to='/sp-contact'/>}></Route>
      <Route path='/profile/:username' element={<Profile/>}></Route>
      <Route path='/call' element={<Effect/>}></Route>
      <Route path='/form' element={<Formik/>}></Route>
      <Route path='*' element={<Notfound/>}></Route>
    </Routes>
    
    </>
  )
}

export default App