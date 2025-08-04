
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link} from 'react-router-dom';


import App from './App';
export default function Navb() {
  return (
    <>
    <App/>
     <Navbar bg="primary" data-bs-theme="dark">
  <Container>
    <Navbar.Brand href="#home">Home</Navbar.Brand>
    <Nav className="me-auto">
    <nav style={{ display: 'flex', gap: '20px', padding: '10px' }}>
      <Link to="/Menucard" style={{ textDecoration: 'none' }}>Menucard</Link>
      <Link to="/Menu" style={{ textDecoration: 'none' }}>Menu</Link>
      <Link to="/Qtymast" style={{ textDecoration: 'none' }}>Qtymast</Link>
      <Link to="/Foodgroup" style={{ textDecoration: 'none' }}>Foodgroup</Link>
    </nav>
   
    </Nav>
    
  </Container>
</Navbar>
<br /><br />
 <h1>WELCOME TO MY RESTAURANT</h1>
</>
  )
}