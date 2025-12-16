import React, { useEffect, useState } from "react";
import Axios from "axios";

function ListaCategoria() {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    Axios.get("http://localhost:3001/api/productos")
      .then((res) => {
        const agrupadas = res.data.reduce((acc, prod) => {
          if (!acc[prod.category]) {
            acc[prod.category] = {
              nombre: prod.category,
              totalProductos: 0,
              stockTotal: 0,
              imagen: prod.image // primera imagen de referencia
            };
          }

          acc[prod.category].totalProductos += 1;
          acc[prod.category].stockTotal += prod.stock;

          return acc;
        }, {});

        setCategorias(Object.values(agrupadas));
      })
      .catch(console.error);
  }, []);

  return (
    <div className="content-wrapper">

      {/* Header */}
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>Categorías</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><a href="/">Inicio</a></li>
                <li className="breadcrumb-item active">Categorías</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Resumen por categoría</h3>
            </div>

            <div className="card-body">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th>Imagen</th>
                    <th>Categoría</th>
                    <th>Productos</th>
                    <th>Stock</th>
                  </tr>
                </thead>
                <tbody>

                  {categorias.map((cat) => (
                    <tr key={cat.nombre}>
                      <td>
                        <img
                          src={cat.imagen}
                          alt={cat.nombre}
                          style={{
                            width: "60px",
                            borderRadius: "50%"
                          }}
                        />
                      </td>
                      <td className="text-capitalize">{cat.nombre}</td>
                      <td>{cat.totalProductos}</td>
                      <td>{cat.stockTotal}</td>
                    </tr>
                  ))}

                  {categorias.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No hay categorías
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default ListaCategoria;
