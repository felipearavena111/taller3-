import React, { useState } from 'react';
import { FaTrash, FaStar } from 'react-icons/fa'; 

const Lista = ({ listaContactos, eliminarContacto, alternarFavorito }) => {
    const [busqueda, setBusqueda] = useState('');
    const contactosFiltrados = listaContactos.filter((contacto) =>
        contacto.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="card p-4 shadow-sm h-100">
            <h4 className="mb-3">Directorio</h4>
            <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar por nombre..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
            </div>
            {contactosFiltrados.length === 0 ? (
                <div className="alert alert-info text-center">
                    No se encontraron contactos.
                </div>
            ) : (
                <ul className="list-group">
                    {contactosFiltrados.map((contacto) => (
                        <li
                            key={contacto.id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >
                            <div>
                                <h5 className="mb-0">{contacto.nombre}</h5>
                                <small className="text-muted d-block">{contacto.correo}</small>
                                <small className="text-muted">{contacto.telefono}</small>
                            </div>
                            <button
                                className={`btn btn-sm me-2 ${contacto.favorito ? 'btn-warning' : 'btn-outline-secondary'}`}
                                onClick={() => alternarFavorito(contacto.id)}
                                title="Marcar como favorito"
                            >
                                <FaStar />
                            </button>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => eliminarContacto(contacto.id)}
                                title="Eliminar contacto"
                            >
                                <FaTrash />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Lista;