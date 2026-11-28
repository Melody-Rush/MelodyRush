import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import SidebarAdmin from '../components/SidebarAdmin';
import './css/Admin.css';

function ListarBoletas() {
  const [boletas, setBoletas] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarBoletas = () => {
    api.get('/boletas/')
      .then((res) => {
        setBoletas(res.data);
        setCargando(false);
      })
      .catch((err) => {
        console.error('Error al cargar boletas:', err);
        setCargando(false);
      });
  };

  useEffect(() => {
    cargarBoletas();
  }, []);

  const cambiarEstado = (id, nuevoEstado) => {
    api.put(`/boletas/${id}/`, { estado: nuevoEstado })
      .then(() => {
        setBoletas((prev) =>
          prev.map((b) => (b.id === id ? { ...b, estado: nuevoEstado } : b))
        );
      })
      .catch(() => alert('No se pudo actualizar el estado de la boleta.'));
  };

  return (
    <div className="contenedor-pagina">
      <SidebarAdmin />
      <div className="contenedor-pri">
        <header>
          <h1>BOLETAS Y ÓRDENES DE COMPRA</h1>
        </header>
        <div className="barra-separadora"></div>

        <main>
          {cargando ? (
            <p>Cargando historial de boletas...</p>
          ) : (
            <table className="tabla-admin">
              <thead>
                <tr>
                  <th>N° Boleta</th>
                  <th>Cliente</th>
                  <th>Fecha</th>
                  <th>Detalle Ítems</th>
                  <th>Dirección Envío</th>
                  <th>Total</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {boletas.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                      Aún no existen boletas emitidas.
                    </td>
                  </tr>
                ) : (
                  boletas.map((b) => (
                    <tr key={b.id}>
                      <td><strong>#MR-{b.id}</strong></td>
                      <td>{b.usuario_nombre || 'Cliente'}</td>
                      <td>{new Date(b.fecha).toLocaleDateString('es-CL')}</td>
                      <td>
                        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.85rem' }}>
                          {b.detalles?.map((d) => (
                            <li key={d.id}>
                              {d.cantidad}x {d.producto_nombre} (${Number(d.subtotal).toLocaleString('es-CL')})
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td>{b.direccion_envio}</td>
                      <td><strong>${Number(b.total).toLocaleString('es-CL')}</strong></td>
                      <td>
                        <select
                          value={b.estado}
                          onChange={(e) => cambiarEstado(b.id, e.target.value)}
                          style={{ padding: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', fontWeight: 'bold' }}
                        >
                          <option value="PENDIENTE">Pendiente</option>
                          <option value="PAGADA">Pagada</option>
                          <option value="DESPACHADA">Despachada</option>
                          <option value="ENTREGADA">Entregada</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </main>
      </div>
    </div>
  );
}

export default ListarBoletas;