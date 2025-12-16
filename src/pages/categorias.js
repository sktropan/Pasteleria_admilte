import React from 'react';
import NavbarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import ListaCategoria from './components/listar_categoria';
import Footer from './components/footer';

function Categorias() {
    return (
        <div>
            <NavbarPrincipal/>
            <SideMenu/>
            <ListaCategoria/>
             <Footer/>
        </div>
    );
}

export default Categorias;