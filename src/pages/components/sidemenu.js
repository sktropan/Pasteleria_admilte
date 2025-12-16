import React from 'react';

function SideMenu() {

    return (
        <aside
            className="main-sidebar elevation-4"
            style={{
                backgroundColor: "#F7EFE7",           // Fondo crema
                borderRight: "3px solid #E8D4CC"
            }}
        >

            {/* Logo Pastelería */}
            <a
                href="/"
                className="brand-link"
                style={{
                    backgroundColor: "#E7C7BE",
                    color: "#7A5C58",
                    fontWeight: "600",
                    borderBottom: "2px solid #DDB7AD"
                }}
            >
                <img
                    src="/img/pasteleria-logo.png"
                    alt="Logo"
                    className="brand-image img-circle elevation-3"
                    style={{ opacity: "1", border: "2px solid #FAF4F1" }}
                />
                <span className="brand-text font-weight-light">
                    Pastelería DulceArte
                </span>
            </a>

            <div className="sidebar">

                {/* Usuario */}
                <div
                    className="user-panel mt-3 pb-3 mb-3 d-flex"
                    style={{
                        borderBottom: "1px solid #E8D4CC"
                    }}
                >
                    <div className="image">
                        <img
                            src="/img/icon.png"
                            className="img-circle elevation-2"
                            alt="User"
                            style={{
                                border: "2px solid #DDB7AD"
                            }}
                        />
                    </div>
                    <div className="info">
                        <a
                            href="#"
                            className="d-block"
                            style={{
                                color: "#7A5C58",
                                fontWeight: "600"
                            }}
                        >
                            Administrador
                        </a>
                    </div>
                </div>

                {/* Buscador */}
                <div className="form-inline">
                    <div
                        className="input-group"
                        data-widget="sidebar-search"
                        style={{
                            backgroundColor: "#FAF4F1",
                            borderRadius: "8px",
                            border: "1px solid #E8D4CC"
                        }}
                    >
                        <input
                            className="form-control form-control-sidebar"
                            type="search"
                            placeholder="Buscar..."
                            aria-label="Search"
                            style={{
                                backgroundColor: "#FFFFFF",
                                color: "#7A5C58",
                                border: "none"
                            }}
                        />
                        <div className="input-group-append">
                            <button
                                className="btn btn-sidebar"
                                style={{
                                    backgroundColor: "#DDB7AD",
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="fas fa-search fa-fw" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Menú */}
                <nav className="mt-3">
                    <ul
                        className="nav nav-pills nav-sidebar flex-column"
                        data-widget="treeview"
                        role="menu"
                        data-accordion="false"
                    >

                        {/* Inicio */}
                        <li className="nav-item menu-open">
                            <a
                                href="/"
                                className="nav-link active"
                                style={{
                                    backgroundColor: "#DDB7AD",
                                    color: "#7A5C58",
                                    fontWeight: "700",
                                    borderRadius: "8px"
                                }}
                            >
                                <i className="nav-icon fas fa-home" />
                                <p>Inicio</p>
                            </a>
                        </li>

                        {/* Productos */}
                        <li className="nav-item">
                            <a
                                href="/productos"
                                className="nav-link"
                                style={{
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="nav-icon fas fa-birthday-cake" />
                                <p>Productos</p>
                            </a>
                        </li>

                        {/* Categorías */}
                        <li className="nav-item">
                            <a
                                href="/categorias"
                                className="nav-link"
                                style={{
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="nav-icon fas fa-tags" />
                                <p>Categorías</p>
                            </a>
                        </li>

                        {/* Pedidos */}
                        <li className="nav-item">
                            <a
                                href="/pedidos"
                                className="nav-link"
                                style={{
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="nav-icon fas fa-shopping-cart" />
                                <p>Pedidos</p>
                            </a>
                        </li>

                        {/* Clientes */}
                        <li className="nav-item">
                            <a
                                href="/clientes"
                                className="nav-link"
                                style={{
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="nav-icon fas fa-users" />
                                <p>Clientes</p>
                            </a>
                        </li>

                        {/* Reportes */}
                        <li className="nav-item">
                            <a
                                href="/reportes"
                                className="nav-link"
                                style={{
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="nav-icon fas fa-chart-bar" />
                                <p>Reportes</p>
                            </a>
                        </li>

                        {/* Configuración */}
                        <li className="nav-item">
                            <a
                                href="/configuracion"
                                className="nav-link"
                                style={{
                                    color: "#7A5C58"
                                }}
                            >
                                <i className="nav-icon fas fa-cog" />
                                <p>Configuración</p>
                            </a>
                        </li>

                    </ul>
                </nav>
            </div>
        </aside>
    );
}

export default SideMenu;
