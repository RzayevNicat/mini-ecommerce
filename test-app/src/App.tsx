
import { Outlet } from 'react-router-dom';
import Nav from './components/layout/Nav';
import "./App.css"


function App() {


  return (
    <div>
      <Nav />
 
        <Outlet />
   
      
      {/* <Foot /> */}
    </div>

  )
}

export default App
