import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './Pages/Home/home';
import About from './Pages/About/About';
import Produtos from './Pages/Produtos/produtos';
import Contato from './Pages/Contato/contato';

function App() {
  return (
    <BrowserRouter>
      <div className="layout">

        <nav className="navbar">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <NavLink to="/produtos">Produtos</NavLink>
          <NavLink to="/contato">Contato</NavLink>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 - Guia React Router</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;

