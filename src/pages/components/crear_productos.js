import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Axios from 'axios';


function CrearProductoFinal() {
    const [producto, setProducto] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria: '',
        imagen: '',
        stock: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProducto({
            ...producto,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await Axios.post('http://localhost:3002/api/crear-producto', producto);

            alert('Producto creado exitosamente');
            navigate('/productos');
        } catch (error) {
            console.error('Error al crear el producto:', error);
            alert('Hubo un error al crear el producto');
        }
    };


    return (
        <div className="container mt-4">
            <h2 className="mb-4">Crear Nuevo Producto</h2>

            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="nombre" className="form-label">Nombre del Producto</label>
                        <input
                            type="text"
                            className="form-control"
                            id="nombre"
                            name="nombre"
                            value={producto.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label htmlFor="categoria" className="form-label">Categoría</label>
                        <select
                            className="form-control"
                            id="categoria"
                            name="categoria"
                            value={producto.categoria}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Seleccionar categoría</option>
                            <option value="pasteles">Pasteles</option>
                            <option value="postres">Postres</option>
                            <option value="galletas">Galletas</option>
                            {/* Agregar más categorías según necesites */}
                        </select>
                    </div>

                    <div className="col-12 mb-3">
                        <label htmlFor="descripcion" className="form-label">Descripción</label>
                        <textarea
                            className="form-control"
                            id="descripcion"
                            name="descripcion"
                            rows="3"
                            value={producto.descripcion}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="col-md-4 mb-3">
                        <label htmlFor="precio" className="form-label">Precio ($)</label>
                        <input
                            type="number"
                            className="form-control"
                            id="precio"
                            name="precio"
                            step="0.01"
                            min="0"
                            value={producto.precio}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-4 mb-3">
                        <label htmlFor="stock" className="form-label">Stock</label>
                        <input
                            type="number"
                            className="form-control"
                            id="stock"
                            name="stock"
                            min="0"
                            value={producto.stock}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-4 mb-3">
                        <label htmlFor="imagen" className="form-label">URL de la Imagen</label>
                        <input
                            type="text"
                            className="form-control"
                            id="imagen"
                            name="imagen"
                            value={producto.imagen}
                            onChange={handleChange}
                            placeholder="https://mis-pasteles.cl/imagenes/torta-chocolate.jpg" />
                    </div>
                </div>

                <div className="d-flex justify-content-between mt-4">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate('/productos')}
                    >
                        Cancelar
                    </button>
                    <button type="submit" className="btn btn-primary">
                        Crear Producto
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CrearProductoFinal;