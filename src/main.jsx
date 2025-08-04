import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Login from './Login.jsx'
// import Home from './Home.jsx';
import Menucard from './Menu.jsx';
import Qtymast from './Qtymast.jsx';
import Navb from './Navb.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import Menu from './Menucard.jsx';
import Foodgroup from './Foodgroup.jsx';

function Main() {
  const location = useLocation();
  const hideNavOnRoutes = ['/']; // Routes where Navb should be hidden

  return (
    <>
      {!hideNavOnRoutes.includes(location.pathname) && <Navb />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/App" element={<App />} />
        <Route path="/Menucard" element={<Menucard />} />
        <Route path="/Menu" element={<Menu />} />
        <Route path="/Qtymast" element={<Qtymast />} />
        <Route path="/Foodgroup" element={<Foodgroup />} />
      </Routes>
    </>
  );
}

createRoot(document.getElementById('root')).render(

    <BrowserRouter>
      <Main />
    </BrowserRouter>
  
);
