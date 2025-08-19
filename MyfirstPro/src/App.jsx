import React from 'react'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
import { AppBar, Toolbar, Container } from "@mui/material";
import Home from './components/Router/Home';
import About from './components/Router/About';
import Contact from './components/Router/Contact';
function App() {
 return<>
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
          <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About Us</Link>
          <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact Us</Link>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Container>
    </BrowserRouter>
 </>
}

export default App
