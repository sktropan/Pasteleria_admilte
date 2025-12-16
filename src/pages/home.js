import React from "react";
import NavbarPrincipal from "./components/navbar";
import SideMenu from "./components/sidemenu";
import ContentMain from "./components/contentMain";
import Footer from "./components/footer";

function Home() {
    return (
        <div className="wrapper">
            <NavbarPrincipal />
            <SideMenu />
            <ContentMain />
            <Footer/>
        </div>
    );
}

export default Home;
