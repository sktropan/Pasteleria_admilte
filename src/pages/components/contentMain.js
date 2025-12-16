import React from "react";

function ContentMain() {

    return (
   <div className="content-wrapper" style={{ backgroundColor: "#FFF3EB" }}>

      {/* Header */}
      <section className="content-header">
        <div className="container-fluid" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
           <img 
              src="/img/cupcake.png" 
              alt="cupcake"
              style={{ width: "45px", height: "45px", objectFit: "contain" }}
            />
            <div>
                  <h1 style={{ color: "#C98267", fontWeight: "bold" }}>
            Panel Principal
          </h1>
          <p className="text-muted"  style={{ color: "#A97463" }}>
            Bienvenida al sistema de gestión de Pastelería DulceArte
          </p>
            </div>
          
        </div>
      </section>

      {/* Content */}
      <section className="content">
        <div className="container-fluid">

          {/* Métricas */}
          <div className="row">

            <div className="col-lg-3 col-6">
              <div
                className="small-box"
                style={{ backgroundColor: "#F3C9A9", color: "#8A5E4A" }}
              >
                <div className="inner">
                  <h3>12</h3>
                  <p>Pedidos Hoy</p>
                </div>
                <div className="icon">
                  <i className="fas fa-shopping-cart" />
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div
                className="small-box"
                style={{ backgroundColor: "#FAD9C1", color: "#8A5E4A" }}
              >
                <div className="inner">
                  <h3>8</h3>
                  <p>Pasteles Activos</p>
                </div>
                <div className="icon">
                  <i className="fas fa-birthday-cake" />
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div
                className="small-box"
                style={{ backgroundColor: "#F6E0D0", color: "#8A5E4A" }}
              >
                <div className="inner">
                  <h3>$125.000</h3>
                  <p>Ventas del Día</p>
                </div>
                <div className="icon">
                  <i className="fas fa-dollar-sign" />
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div
                className="small-box"
                style={{ backgroundColor: "#F5C7A9", color: "#8A5E4A" }}
              >
                <div className="inner">
                  <h3>34</h3>
                  <p>Clientes</p>
                </div>
                <div className="icon">
                  <i className="fas fa-users" />
                </div>
              </div>
            </div>

          </div>

          <div className="row mt-4">
            <div className="col-12">
              <div
                className="card"
                style={{
                  borderRadius: "15px",
                  backgroundColor: "#F6EDE6",
                  border: "1px solid #F3C9A9"
                }}
              >
                <div className="card-body">
                  <h5 style={{ color: "#C98267" }}>
                    Resumen del Día
                  </h5>
                  <p className="text-muted" style={{ color: "#A97463" }}>
                    Hoy se han registrado nuevos pedidos y el stock se mantiene estable.
                    Revisa la sección de pedidos para más detalles.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>

    );


}

export default ContentMain;