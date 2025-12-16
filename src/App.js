import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import Producto from './pages/productos';
import DetallesPastel from './pages/detallePastel';  
import Inicio from './pages/inicio';
import Categorias from './pages/categorias';
import Edicion_Producto from './pages/edicion_producto';
import CrearProducto from './pages/creacion_producto';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/productos' element={<Producto/>} />
        <Route path='/inicio' element={<Inicio/>} />
        <Route path='/categorias' element={<Categorias/>} />
        <Route path='/productos/:id' element={<DetallesPastel/>}></Route>
        <Route path='/editar_productos/id' element={<Edicion_Producto/>}></Route>
        <Route path='/crear_productos' element={<CrearProducto/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;

