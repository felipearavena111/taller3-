import React, { useState } from 'react';

const Formulario = ({ agregarContacto }) => {
    // Estados para los campos
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [telefono, setTelefono] = useState('');
    const [error, setError] = useState('');

    const enviarFormulario = (e) => {
        e.preventDefault();
        if (!nombre.trim()) {
            setError('El nombre es obligatorio.');
            return;
        }
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo)) {
            setError('El correo electrónico no es válido.');
            return;
        }
        const regexTelefono = /^[0-9]{9}$/;
        if (!regexTelefono.test(telefono)) {
            setError('El teléfono debe tener 9 números (sin espacios ni guiones).');
            return;
        }
        setError('');
        const nuevoContacto = {
            id: Date.now(),
            nombre,
            correo,
            telefono
        };
        agregarContacto(nuevoContacto);
        setNombre('');
        setCorreo('');
        setTelefono('');
    };
    return (
        <div className="card p-4 shadow-sm">
            <h4 className="mb-3">Agregar Contacto</h4>
            <form onSubmit={enviarFormulario}>
                <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: Nombre Apellido"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Correo Electrónico</label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="ejemplo@correo.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Teléfono</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: 912345678"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                    />
                </div>
                {error && <div className="alert alert-danger p-2">{error}</div>}
                <button type="submit" className="btn btn-primary w-100">
                    Guardar Contacto
                </button>
            </form>
        </div>
    );
};

export default Formulario;