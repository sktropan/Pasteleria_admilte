import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditarProducto() {
    const { id } = useParams(); // Obtener el ID del producto de la URL
    const navigate = useNavigate();

    const [producto, setProducto] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria: '',
        imagen: '',
        stock: ''
    });

    // Cargar datos del producto cuando el componente se monta
    useEffect(() => {
        const fetchProducto = async () => {
            try {
                const response = await fetch(`/api/productos/${id}`);
                const productoData = await response.json();
                setProducto(productoData);
            } catch (error) {
                console.error('Error al cargar el producto:', error);
            }
        };

        fetchProducto();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProducto({
            ...producto,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Aquí iría la lógica para actualizar el producto en el backend
        console.log('Producto actualizado:', producto);

        // Simulación de éxito
        alert('Producto actualizado exitosamente');
        navigate('/productos');
    };

    const handleDelete = () => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
            // Lógica para eliminar el producto
            console.log('Producto eliminado:', id);
            alert('Producto eliminado exitosamente');
            navigate('/productos');
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Editar Producto</h2>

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
                        />
                    </div>
                </div>

                {producto.imagen && (
                    <div className="mb-4">
                        <label className="form-label">Vista previa de la imagen:</label>
                        <div>
                            <img
                                src={producto.imagen}
                                alt="Vista previa"
                                className="img-thumbnail"
                                style={{ maxWidth: '200px', maxHeight: '200px' }}
                            />
                        </div>
                    </div>
                )}

                <div className="d-flex justify-content-between mt-4">
                    <div>
                        <button
                            type="button"
                            className="btn btn-secondary me-2"
                            onClick={() => navigate('/productos')}
                        >
                            Cancelar
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={handleDelete}
                        >
                            Eliminar Producto
                        </button>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Guardar Cambios
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditarProducto;