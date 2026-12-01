import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';



function Header() {
  return (
    <Navbar expand="lg" className="bg-black w-100" sticky="top">
      <Container>
        <Navbar.Brand href="#home">
          <img src="/Bently.png" alt="" height="60px" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto w-100">
            <Nav.Link href="/">Home</Nav.Link>
            
            <Nav.Link href="/About">About us</Nav.Link>
            <Nav.Link href="/mili">Discovers</Nav.Link>
            <Nav.Link href="/nini">Services</Nav.Link> 
            <NavDropdown title="Models" id="basic-nav-dropdown">
              <NavDropdown.Item href="/nibo">New Updates</NavDropdown.Item>
              <NavDropdown.Item href="/okay">
                Coming soon
              </NavDropdown.Item>
              
            </NavDropdown>   
             <button>Sign up</button>        
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header