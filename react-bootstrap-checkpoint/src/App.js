import React from 'react';
import { Navbar, Container, Nav, Row, Col, Card } from 'react-bootstrap';


function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">React-Bootstrap Demo</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <Container className="my-4">
          <h1 className="text-center mb-4">Welcome to React Bootstrap</h1>
          <Row xs={1} md={3} className="g-4">
            {[1, 2, 3].map((i) => (
              <Col key={i}>
                <Card>
                  <Card.Img
                    variant="top"
                    src={`https://picsum.photos/seed/${i}/600/300`}
                    alt={`Card ${i}`}
                  />
                  <Card.Body>
                    <Card.Title>Card {i}</Card.Title>
                    <Card.Text>
                      This is a simple card example using react-bootstrap components.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
