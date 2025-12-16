import React from 'react';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Axios from 'axios';

function DetallesPastel() {

    const { id } = useParams();
    const [productoNombre, setProductoNombre] = useState('');
    const [productoSubtitulo, setProductoSubtitulo] = useState('');
    const [productoImagen, setProductoImagen] = useState('');


    useEffect(() => {
        Axios.get('http://localhost:3001/api/productos/' + id)
            .then((response) => {
                setProductoNombre(response.data.title);
                setProductoSubtitulo(response.data.subtitle);
                setProductoImagen(response.data.image);
            })
            .catch((error) => console.log(error))
    }, [id]);

    return (
        <div>
            <div
                className="content-wrapper"
                style={{
                    backgroundColor: "#FFF3EB",   // durazno pastel de fondo
                    minHeight: "100vh",
                    paddingTop: "20px"
                }}
            >

                {/* Header */}
                <section className="content-header">
                    <div className="container-fluid">
                        <div className="row mb-2">
                            <div className="col-sm-6">
                                <h1 style={{ color: "#C98267", fontWeight: "bold" }}>
                                    Detalle del Pastel
                                </h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item">
                                        <a href="#" style={{ color: "#A97463" }}>Inicio</a>
                                    </li>
                                    <li
                                        className="breadcrumb-item active"
                                        style={{ color: "#C98267" }}
                                    >
                                        Detalle
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contenido principal */}
                <section className="content">
                    <div className="container-fluid">
                        <div className="row">

                            {/* Columna izquierda */}
                            <div className="col-md-3">

                                {/* Tarjeta del pastel */}
                                <div
                                    className="card card-primary card-outline"
                                    style={{
                                        borderRadius: "18px",
                                        border: "2px solid #F5C7A9",
                                        backgroundColor: "#FCE6D9",
                                        boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
                                    }}
                                >
                                    <div className="card-body box-profile">

                                        <div className="text-center">
                                            <img
                                                className="profile-user-img img-fluid img-circle"
                                                src={productoImagen}
                                                alt="Pastel"
                                                style={{
                                                    border: "4px solid #F5C7A9",
                                                    background: "#fff",
                                                }}
                                            />
                                        </div>

                                        <h3
                                            className="profile-username text-center"
                                            style={{ color: "#C98267", fontWeight: "bold" }}
                                        >
                                            {productoNombre}
                                        </h3>

                                        <p
                                            className="text-muted text-center"
                                            style={{ color: "#A97463" }}
                                        >
                                            {productoSubtitulo}
                                        </p>

                                        <ul className="list-group list-group-unbordered mb-3">
                                            <li
                                                className="list-group-item"
                                                style={{ backgroundColor: "#F7DCCB" }}
                                            >
                                                <b style={{ color: "#8A5E4A" }}>Nivel:</b>
                                                <span className="float-right">Premium</span>
                                            </li>
                                            <li
                                                className="list-group-item"
                                                style={{ backgroundColor: "#F7DCCB" }}
                                            >
                                                <b style={{ color: "#8A5E4A" }}>Porciones:</b>
                                                <span className="float-right">12</span>
                                            </li>
                                            <li
                                                className="list-group-item"
                                                style={{ backgroundColor: "#F7DCCB" }}
                                            >
                                                <b style={{ color: "#8A5E4A" }}>Recomendado:</b>
                                                <span className="float-right">Fiestas</span>
                                            </li>
                                        </ul>

                                        <a
                                            href="#"
                                            className="btn btn-block"
                                            style={{
                                                backgroundColor: "#D89A7A",
                                                color: "white",
                                                fontWeight: "bold",
                                                borderRadius: "10px"
                                            }}
                                        >
                                            Agregar al Carrito
                                        </a>
                                    </div>
                                </div>

                                {/* ABOUT ME pastel */}
                                <div
                                    className="card"
                                    style={{
                                        backgroundColor: "#FCE6D9",
                                        borderRadius: "15px",
                                        border: "1.5px solid #F5C7A9"
                                    }}
                                >
                                    <div
                                        className="card-header"
                                        style={{
                                            backgroundColor: "#F3BFA0",
                                            borderRadius: "15px 15px 0 0"
                                        }}
                                    >
                                        <h3 className="card-title" style={{ color: "#8A5E4A" }}>
                                            Información del Pastel
                                        </h3>
                                    </div>

                                    <div className="card-body">

                                        <strong style={{ color: "#C98267" }}>
                                            <i className="fas fa-book mr-1" /> Ingredientes
                                        </strong>
                                        <p className="text-muted">
                                            Bizcocho suave, crema chantilly, frutillas frescas.
                                        </p>
                                        <hr />

                                        <strong style={{ color: "#C98267" }}>
                                            <i className="fas fa-map-marker-alt mr-1" /> Origen
                                        </strong>
                                        <p className="text-muted">Pastelería Dulce Amor</p>
                                        <hr />

                                        <strong style={{ color: "#C98267" }}>
                                            <i className="fas fa-hand-holding-heart mr-1" /> Perfecto para
                                        </strong>
                                        <p className="text-muted">
                                            Cumpleaños, celebraciones y regalos románticos.
                                        </p>

                                    </div>
                                </div>
                            </div>

                            {/* Columna derecha */}
                            <div className="col-md-9">

                                <div
                                    className="card"
                                    style={{
                                        borderRadius: "18px",
                                        border: "2px solid #F5C7A9",
                                        backgroundColor: "#FCE6D9",
                                        boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
                                    }}
                                >
                                    <div
                                        className="card-header p-2"
                                        style={{
                                            backgroundColor: "#F3BFA0",
                                            borderRadius: "18px 18px 0 0"
                                        }}
                                    >
                                        <ul className="nav nav-pills">
                                            <li className="nav-item">
                                                <a className="nav-link active" href="#activity" data-toggle="tab">
                                                    Información
                                                </a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" href="#timeline" data-toggle="tab">
                                                    Fotos
                                                </a>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="card-body">
                                        <div className="tab-content">

                                            {/* ACTIVITY */}
                                            <div className="active tab-pane" id="activity">
                                                <p style={{ color: "#8A5E4A" }}>
                                                    Este pastel está elaborado con ingredientes frescos y la receta clásica de la casa.
                                                    Suave, húmedo y lleno de sabor.
                                                </p>
                                            </div>

                                            {/* TIMELINE --- aquí podrías poner fotos reales del pastel */}
                                            <div className="tab-pane" id="timeline">
                                                <div className="timeline timeline-inverse">
                                                    <div className="time-label">
                                                        <span className="bg-pink" style={{ backgroundColor: "#D89A7A", color: "white" }}>
                                                            Galería
                                                        </span>
                                                    </div>

                                                    <div>
                                                        <img
                                                            src="https://i.imgur.com/FIKbE2H.jpeg"
                                                            className="img-fluid mb-3"
                                                            style={{ borderRadius: "15px", border: "3px solid #F5C7A9" }}
                                                        />
                                                    </div>

                                                    <div>
                                                        <img
                                                            src="https://i.imgur.com/Ft7q7bT.jpeg"
                                                            className="img-fluid"
                                                            style={{ borderRadius: "15px", border: "3px solid #F5C7A9" }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}

export default DetallesPastel;
