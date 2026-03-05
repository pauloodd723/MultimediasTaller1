// src/app/Layout.jsx  
import { Outlet, useLocation } from "react-router-dom";
import { Container, Navbar, Nav, Dropdown } from "react-bootstrap";
import { AnimatePresence, motion } from "framer-motion";

function Layout() {
  const location = useLocation();

  return (
    <div className="d-flex flex-column vh-100">
      {/* Cabecera fija */}
      <Navbar expand="lg" bg="dark" variant="dark">
        <Container fluid>
          <Navbar.Brand href="#">Portafolio</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarSupportedContent" />
          <Navbar.Collapse id="navbarSupportedContent">
            <Nav className="me-auto">
              <Nav.Link href="/">Inicio</Nav.Link>

              {/* Prácticas 1 */}
              <Dropdown>
                <Dropdown.Toggle as={Nav.Link} id="dropdown-practicas">
                  Prácticas 1
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item href="/ejercicio2">Texturas</Dropdown.Item>
                  <Dropdown.Item href="/ejercicio3">Plano y Figuras</Dropdown.Item>
                  <Dropdown.Item href="/ejercicio4">Agrupación - React</Dropdown.Item>
                  <Dropdown.Item href="/ejercicio5">Agrupación - Three.js</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {/* Laboratorio */}
              <Dropdown>
                <Dropdown.Toggle as={Nav.Link} id="dropdown-laboratorio">
                  Laboratorio
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item href="/lab1">Lab 1 Texturas + Clic</Dropdown.Item>
                  <Dropdown.Item href="/lab2">Lab 2 Modelo GLB + Iluminación</Dropdown.Item>
                  <Dropdown.Item href="/lab3">Lab 3 Map · Alpha · Emissive + Notas</Dropdown.Item>
                  <Dropdown.Item href="/lab4">Lab 4 Grupos + Colores</Dropdown.Item>
                  <Dropdown.Item href="/lab5">Lab 5 HDRI Environment Map</Dropdown.Item>
                  <Dropdown.Item href="/lab6">Lab 6 Living Room + Video + Audio</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Contenedor con transición */}
      <Container
        fluid
        className="flex-grow-1 p-4"
        style={{ backgroundColor: "black", color: "white" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </Container>
    </div>
  );
}

export default Layout;
