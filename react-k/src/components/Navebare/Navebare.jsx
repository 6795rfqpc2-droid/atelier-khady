import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../assets/images/logo.jpg'
import "./Navebare.css";
function Navebare() {
  return (
    <Navbar expand="lg" className="site-navbar">
      <Container>
        <img src={logo} alt="CinéKids" height="40" />
        <Navbar.Brand href="#home">
            <span className='cine'>Ciné</span>
            <span className='kids'>kids</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-4">

            <Nav.Link href="#home">
               <span className='accueil'>Accueil</span>
            </Nav.Link>

            <Nav.Link href="#films">
                <span className='nav-films'>Films</span>
            </Nav.Link>

            <Nav.Link href="#contact">
                <span className='Apropos'>A propos</span>
            </Nav.Link>
            
            <Nav.Link href="#Apropos">
                <span className='contact'>Contact</span>
            </Nav.Link>

        
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navebare;