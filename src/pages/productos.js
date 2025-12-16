import React from 'react';
import ListaProductos from './components/listar_productos';
import NavbarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import Footer from './components/footer';
import EdicionProducto from './edicion_producto';

function Producto() {
    return (
        <div>
            <NavbarPrincipal/>
            <SideMenu/>
            <ListaProductos/>
            <EdicionProducto/>
            
            <Footer/>
        </div>
    );
}

export default Producto;