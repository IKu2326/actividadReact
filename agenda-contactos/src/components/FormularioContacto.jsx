import React, { useState } from 'react';
import './FormularioContacto.css';
import Swal from 'sweetalert2';

const FormularioContacto = ({ onAgregar }) => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [telefono, setTelefono] = useState('');
    const [errores, setErrores] = useState({});

    const validar = () => {
        const nuevosErrores = {};

        if (!nombre.trim()) {
            nuevosErrores.nombre = 'El nombre es obligatorio.';
        }

        if (!correo.trim()) {
            nuevosErrores.correo = 'El correo es obligatorio.';
        } else if (!/^\S+@\S+\.\S+$/.test(correo)) {
            nuevosErrores.correo = 'El formato del correo no es válido.';
        }

        if (!telefono.trim()) {
            nuevosErrores.telefono = 'El teléfono es obligatorio.';
        } else if (!/^\d{10}$/.test(telefono)) {
            nuevosErrores.telefono = 'El teléfono debe tener exactamente 10 dígitos numéricos.';
        }

        setErrores(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;
    };

    const manejarEnvio = (e) => {
        e.preventDefault();

        // Verifica si todos están vacíos
        if (!nombre.trim() && !correo.trim() && !telefono.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Formulario vacío',
                text: 'Por favor completa al menos un campo antes de enviar.',
            });
            return;
        }

        if (validar()) {
            const nuevoContacto = {
                nombre,
                correo,
                telefono
            };

            onAgregar(nuevoContacto);
            setNombre('');
            setCorreo('');
            setTelefono('');
            setErrores({});

            Swal.fire({
                icon: 'success',
                title: 'Contacto agregado',
                showConfirmButton: false,
                timer: 1500
            });
        }
    };


    return (
        <form onSubmit={manejarEnvio} className='formulario-container'>
            <div>
                <label>Nombre:</label><br />
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    
                />
                {errores.nombre && <p style={{ color: 'red' }}>{errores.nombre}</p>}
            </div>

            <div>
                <label>Correo:</label><br />
                <input
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                   
                />
                {errores.correo && <p style={{ color: 'red' }}>{errores.correo}</p>}
            </div>

            <div>
                <label>Teléfono:</label><br />
                <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    pattern="[0-9]{10}"
                    maxLength={10}
                />
                {errores.telefono && <p style={{ color: 'red' }}>{errores.telefono}</p>}
            </div>

            <button type="submit" disabled={!nombre || !correo || !telefono || Object.keys(errores).length > 0}>
                Agregar Contacto
            </button>
        </form>
    );
};

export default FormularioContacto;
