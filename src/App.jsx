import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home/Home'
import Course from './pages/Course/Course'
import Student from './pages/Student/Student'
import Sidebar from './components/Sidebar'
import Login from './pages/Login/Login'
import { ToastContainer } from 'react-toastify'


function App() {

  return (
    <div className='main'>
      <Sidebar/>
      
    <Routes>
      <Route path='/Home' element={<Home />} />
      <Route path='/Course' element={<Course />} />
      <Route path='/Student' element={<Student />} />
      <Route path='/' element={<Login/>}/>
      
    </Routes>
      <ToastContainer/>



  </div>
  )
}

export default App
