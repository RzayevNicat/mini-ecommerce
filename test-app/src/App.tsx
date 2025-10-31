
import { Outlet } from 'react-router-dom';
import Nav from './components/layout/Nav';
import "./App.css"
import { useEffect } from 'react';
import { isTokenExpired, logout } from './authService';




function App() {
useEffect(() => {
  const token = localStorage.getItem("access_token");
  if (!token) {
    return logout()
  };

  const checkToken = () => {
    if (isTokenExpired()) {
      logout(); // bu bir dəfə işləyəcək
    }
  };

  checkToken();

  const interval = setInterval(checkToken, 60000);
  return () => clearInterval(interval);
}, []);
  return (
    <div>
      <Nav />
      <Outlet />
      {/* <Foot /> */}
    </div>

  )
}

export default App
