import React from 'react';
import ListaProductos from './components/listar_productos';
import NavbarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import Footer from './components/footer';

function Producto() {
    return (
        <div>
            <NavbarPrincipal/>
            <SideMenu/>
            <ListaProductos/>
            <Footer/>
        </div>
    );
}

export default Producto;