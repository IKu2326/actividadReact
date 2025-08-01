import React, { useState, useEffect } from 'react';
import FormularioContacto from './FormularioContacto';
import ListaContactos from './ListaContactos';
import Contacto from './Contacto';
import './AgendaApp.css';
import Swal from 'sweetalert2';

const AgendaApp = () => {
    const [contactos, setContactos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [contactoSeleccionado, setContactoSeleccionado] = useState(null);

    useEffect(() => {
        const contactosGuardados = localStorage.getItem('contactos');
        if (contactosGuardados) {
            setContactos(JSON.parse(contactosGuardados));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('contactos', JSON.stringify(contactos));
    }, [contactos]);

    const agregarContacto = (contacto) => {
        setContactos([...contactos, contacto]);
        setMostrarFormulario(false);
    };

    const eliminarContacto = (correo) => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                const nuevosContactos = contactos.filter(contacto => contacto.correo !== correo);
                setContactos(nuevosContactos);

                Swal.fire('Eliminado', 'El contacto fue eliminado.', 'success');
            }
        });
    };

    const contactosFiltrados = contactos.filter((contacto) =>
        contacto.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="agenda-app">
            <h1>Agenda de Contactos</h1>

            <div className='buscador'>

                <input
                    type="text"
                    placeholder="Buscar contacto..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="input-busqueda"
                />

                <button onClick={() => setMostrarFormulario(!mostrarFormulario)} >
                    {mostrarFormulario ? 'Cerrar Formulario' : 'Agregar Contacto'}
                </button>



                {mostrarFormulario && <FormularioContacto onAgregar={agregarContacto} />}

            </div>


            <ListaContactos
                contactos={contactosFiltrados}
                onEliminar={eliminarContacto}
                onSeleccionar={setContactoSeleccionado}
            />

            {contactoSeleccionado && (
                <Contacto contacto={contactoSeleccionado} onCerrar={() => setContactoSeleccionado(null)} />
            )}

        </div>
    );
};

export default AgendaApp;
