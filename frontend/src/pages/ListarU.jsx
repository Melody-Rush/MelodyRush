import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import SidebarAdmin from '../components/SidebarAdmin';
import './css/Admin.css';

function ListarU() {
  const [usuarios, setUsuarios] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/usuarios/')
      .then((res) => setUsuarios(res.data))
      .catch((err) => console.error('Error al cargar usuarios:', err));
  }, []);

  const eliminarUsuario = (id) => {
    if (window.confirm('¿Deseas eliminar este usuario de la base de datos?')) {
      api.delete(`/usuarios/${id}/`)
        .then(() => {
          setUsuarios(usuarios.filter((u) => u.id !== id));
          alert('Usuario eliminado correctamente.');
        })
        .catch((err) => console.error('Error al eliminar:', err));
    }
  };

  return (
    <div className="contenedor-pagina">
      <SidebarAdmin />
      <div className="contenedor-pri">
        <header>
          <h1>LISTADO DE USUARIOS Y ROLES</h1>
          <Link to="/admin/usuarios/agregar" className="btn-auth" style={{ width: 'auto', margin: 0, padding: '10px 20px' }}>
            + Agregar Usuario
          </Link>
        </header>
        <div className="barra-separadora"></div>

        <main>
          <table className="tabla-admin">
            <thead>
              <tr>
                <th>RUN</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Región / Comuna</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                    No hay usuarios registrados en la base de datos.
                  </td>
                </tr>
              ) : (
                usuarios.map((u) => (
                  <tr key={u.id}>
                    <td>{u.run}</td>
                    <td>{u.nombre} {u.apellidos}</td>
                    <td>{u.correo}</td>
                    <td>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        backgroundColor: u.rol === 'ADMIN' ? '#ede9fe' : u.rol === 'VENDEDOR' ? '#fef3c7' : '#e0f2fe',
                        color: u.rol === 'ADMIN' ? '#6d28d9' : u.rol === 'VENDEDOR' ? '#b45309' : '#0369a1'
                      }}>
                        {u.rol || 'CLIENTE'}
                      </span>
                    </td>
                    <td>{u.region} / {u.comuna}</td>
                    <td>
                      <button onClick={() => navigate(`/admin/usuarios/editar/${u.id}`)} className="btn-accion-editar">
                        Editar
                      </button>
                      <button onClick={() => eliminarUsuario(u.id)} className="btn-accion-eliminar">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
}

export default ListarU;