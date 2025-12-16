import React from "react";

function NavbarPrincipal() {
    return (
        <nav
            className="main-header navbar navbar-expand"
            style={{
                backgroundColor: "#FFE7D6",   // durazno pastel
                borderBottom: "2px solid #F5C7A9",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
            }}
        >
            {/* Left navbar links */}
            <ul className="navbar-nav">
                <li className="nav-item">
                    <a
                        className="nav-link"
                        data-widget="pushmenu"
                        href="#"
                        role="button"
                        style={{ color: "#A86A55", fontWeight: "600" }}
                    >
                        <i className="fas fa-bars" />
                    </a>
                </li>

                <li className="nav-item d-none d-sm-inline-block">
                    <a
                        href="index3.html"
                        className="nav-link"
                        style={{ color: "#A86A55", fontWeight: "600" }}
                    >
                        Inicio
                    </a>
                </li>

                <li className="nav-item d-none d-sm-inline-block">
                    <a
                        href="#"
                        className="nav-link"
                        style={{ color: "#A86A55", fontWeight: "600" }}
                    >
                        Contacto
                    </a>
                </li>
            </ul>

            {/* Right navbar links */}
            <ul className="navbar-nav ml-auto">

                {/* Search */}
                <li className="nav-item">
                    <a
                        className="nav-link"
                        data-widget="navbar-search"
                        href="#"
                        role="button"
                        style={{ color: "#A86A55" }}
                    >
                        <i className="fas fa-search" />
                    </a>

                    <div
                        className="navbar-search-block"
                        style={{
                            backgroundColor: "#FFF3EB",
                            borderRadius: "10px",
                            padding: "10px",
                            border: "1px solid #F5C7A9"
                        }}
                    >
                        <form className="form-inline">
                            <div className="input-group input-group-sm">
                                <input
                                    className="form-control form-control-navbar"
                                    type="search"
                                    placeholder="Buscar pastel..."
                                    aria-label="Search"
                                    style={{
                                        backgroundColor: "#FFF8F4",
                                        border: "1px solid #F3BFA0",
                                        color: "#7A5C58"
                                    }}
                                />
                                <div className="input-group-append">
                                    <button
                                        className="btn btn-navbar"
                                        type="submit"
                                        style={{ color: "#A86A55" }}
                                    >
                                        <i className="fas fa-search" />
                                    </button>
                                    <button
                                        className="btn btn-navbar"
                                        type="button"
                                        data-widget="navbar-search"
                                        style={{ color: "#A86A55" }}
                                    >
                                        <i className="fas fa-times" />
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </li>

                {/* Messages */}
                <li className="nav-item dropdown">
                    <a
                        className="nav-link"
                        data-toggle="dropdown"
                        href="#"
                        style={{ color: "#A86A55" }}
                    >
                        <i className="far fa-comments" />
                        <span
                            className="badge navbar-badge"
                            style={{
                                backgroundColor: "#F3BFA0",
                                color: "white"
                            }}
                        >
                            3
                        </span>
                    </a>

                    <div
                        className="dropdown-menu dropdown-menu-lg dropdown-menu-right"
                        style={{ backgroundColor: "#FFF3EB" , border: "1px solid #E8D4CC" }}
                    >
                        <a href="#" className="dropdown-item">
                            <div className="media">
                                <img
                                    src="dist/img/user1-128x128.jpg"
                                    alt="User Avatar"
                                    className="img-size-50 mr-3 img-circle"
                                    style={{ border: "2px solid #F3BFA0" }}
                                />
                                <div className="media-body">
                                    <h3
                                        className="dropdown-item-title"
                                        style={{ color: "#C98267" }}
                                    >
                                        Brad Diesel
                                        <span className="float-right text-sm text-danger" style={{ color: "#D89A7A" }}>
                                            <i className="fas fa-star" />
                                        </span>
                                    </h3>
                                    <p className="text-sm" style={{ color: "#A97463" }}>
                                        Call me whenever you can...
                                    </p>
                                    <p className="text-sm text-muted">
                                        <i className="far fa-clock mr-1" /> 4 Hours Ago
                                    </p>
                                </div>
                            </div>
                        </a>

                        <div className="dropdown-divider" />

                        <a href="#" className="dropdown-item dropdown-footer" style={{ color: "#C98267" }}>
                            Ver todos los mensajes
                        </a>
                    </div>
                </li>

                {/* Notifications */}
                <li className="nav-item dropdown">
                    <a
                        className="nav-link"
                        data-toggle="dropdown"
                        href="#"
                        style={{ color: "#A86A55" }}
                    >
                        <i className="far fa-bell" />
                        <span
                            className="badge navbar-badge"
                            style={{
                                backgroundColor: "#F3BFA0",
                                color: "#A86A55"
                            }}
                        >
                            15
                        </span>
                    </a>

                    <div
                        className="dropdown-menu dropdown-menu-lg dropdown-menu-right"
                        style={{ backgroundColor: "#FFF3EB", border: "1px solid #F5C7A9" }}
                    >
                        <span
                            className="dropdown-item dropdown-header"
                            style={{ color: "#A86A55" }}
                        >
                            15 Notificaciones
                        </span>

                        <div className="dropdown-divider" />
                        <a href="#" className="dropdown-item" style={{ color: "#A97463" }}>
                            <i className="fas fa-envelope mr-2" /> 4 nuevos mensajes
                            <span className="float-right text-muted text-sm">3 mins</span>
                        </a>
                        <div className="dropdown-divider" />
                        <a href="#" className="dropdown-item" style={{ color: "#A97463" }}>
                            <i className="fas fa-users mr-2" /> 8 solicitudes de amistad
                            <span className="float-right text-muted text-sm">12 horas</span>
                        </a>
                        <div className="dropdown-divider" />
                        <a href="#" className="dropdown-item" style={{ color: "#A97463" }}>
                            <i className="fas fa-file mr-2" /> 3 nuevos reportes
                            <span className="float-right text-muted text-sm">2 días</span>
                        </a>

                        <div className="dropdown-divider" />
                        <a
                            href="#"
                            className="dropdown-item dropdown-footer"
                            style={{ color: "#C98267" }}
                        >
                            Ver todas las notificaciones
                        </a>
                    </div>
                </li>

                {/* Fullscreen */}
                <li className="nav-item">
                    <a
                        className="nav-link"
                        data-widget="fullscreen"
                        href="#"
                        role="button"
                        style={{ color: "#C98267" }}
                    >
                        <i className="fas fa-expand-arrows-alt" />
                    </a>
                </li>

                {/* Control Sidebar */}
                <li className="nav-item">
                    <a
                        className="nav-link"
                        data-widget="control-sidebar"
                        data-slide="true"
                        href="#"
                        role="button"
                        style={{ color: "#C98267" }}
                    >
                        <i className="fas fa-th-large" />
                    </a>
                </li>
            </ul>
        </nav>
    );
}

export default NavbarPrincipal;
