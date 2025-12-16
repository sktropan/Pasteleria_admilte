function Footer() {
    return (
        <footer
            style={{
                width: "100%",
                backgroundColor: "#FFE7D6",   // durazno pastel
                borderTop: "2px solid #F5C7A9",
                padding: "40px 0",
                color: "#8A5E4A"
            }}
        >
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                <div className="row">

                    <div className="col-md-4">
                        <h5 style={{ color: "#6E4B3C", fontWeight: "700" }}>DulceArte</h5>
                        <p>Endulzando tus momentos especiales.</p>
                    </div>

                    <div className="col-md-4">
                        <h6 style={{ color: "#6E4B3C", fontWeight: "700" }}>Enlaces</h6>
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            <li><a href="/" style={{ color: "#8A5E4A" }}>Inicio</a></li>
                            <li><a href="/productos" style={{ color: "#8A5E4A" }}>Productos</a></li>
                            <li><a href="/contacto" style={{ color: "#8A5E4A" }}>Contacto</a></li>
                        </ul>
                    </div>

                    <div className="col-md-4">
                        <h6 style={{ color: "#6E4B3C", fontWeight: "700" }}>Síguenos</h6>
                        <p>
                            <i className="fab fa-facebook" style={{ marginRight: "10px" }}></i>
                            <i className="fab fa-instagram" style={{ marginRight: "10px" }}></i>
                            <i className="fab fa-whatsapp"></i>
                        </p>
                    </div>

                </div>

                <div style={{ textAlign: "center", marginTop: "20px", color: "#A97463" }}>
                    © 2025 DulceArte — Todos los derechos reservados
                </div>
            </div>
        </footer>
    );
}

export default Footer;
