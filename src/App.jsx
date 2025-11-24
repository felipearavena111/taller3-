import React, { useState } from 'react';
import Formulario from './componentes/Formulario.jsx';
import Lista from './componentes/Lista.jsx';

const App = () => {
    const [contactos, setContactos] = useState([]);
    const agregarContacto = (nuevoContacto) => {
        setContactos([...contactos, nuevoContacto]);
    };
    const eliminarContacto = (idParaEliminar) => {
        const contactosActualizados = contactos.filter(
            (contacto) => contacto.id !== idParaEliminar
        );
        setContactos(contactosActualizados);
    };
    const alternarFavorito = (id) => {
        const contactosActualizados = contactos.map((contacto) => {
            if (contacto.id === id) {
                return { ...contacto, favorito: !contacto.favorito };
            }
            return contacto;
        });
        setContactos(contactosActualizados);
    };
    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">Agenda de Contactos</h1>
            <div className="row">
                <div className="col-md-5 mb-4">
                    <Formulario agregarContacto={agregarContacto} />
                </div>
                <div className="col-md-7 mb-4">
                    <Lista
                        listaContactos={contactos}
                        eliminarContacto={eliminarContacto}
                        alternarFavorito={alternarFavorito}
                    />
                </div>
            </div>
        </div>
    );
};

export default App;