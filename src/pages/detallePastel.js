import React from 'react';
import NavbarPrincipal from './components/navbar';
import SideMenu from './components/sidemenu';
import Detalles from './components/detalles';
import Footer from './components/footer';

function PastelDetalle() {
    return (
        <div>
            <NavbarPrincipal />
            <SideMenu />
            <Detalles />
             <Footer/>
        </div>
    );
}

export default PastelDetalle;