import './App.css'
import Home from './Home'
import Login from './Login'
import Nav from './Nav'

import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'

function App() {
 

  return (
    <div>
      <BrowserRouter>
       <Nav></Nav>
        <Routes>

          <Route path="/login" element={<Login></Login>}></Route>
          <Route path="/home" element={<Home></Home>}></Route>
        
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
