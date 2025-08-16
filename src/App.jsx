import './App.css'
import { Route,Routes } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import MCU from './MCU'
import Create from './Create'
import Updating from './Updating'
import Deleting from './Deleting'

const App = () =>{
  return(
    <BrowserRouter>
      <Routes>
        <Route path='/MCU' element={<MCU />}></Route>
        {/*<Route path='/Deleting' element={<Deleting />}></Route>
        <Route path='/Create'  element={<Create />}></Route>
        <Route path='/Updating' element={<Updating />}></Route> */} 
      </Routes> 
    </BrowserRouter>
  ) 
} 

export default App
