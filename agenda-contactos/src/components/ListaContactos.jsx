import React from 'react';
import './Contacto.css';

const ListaContactos = ({ contactos, onEliminar }) => {
  if (contactos.length === 0) {
    return <p>No hay contactos aún.</p>;
  }

  return (
    <div className="lista-contactos-container">
      <h2>Lista de Contactos</h2>
      <div>
        <ul className="lista-contactos">
          {contactos.map((contacto, index) => (
            <li key={index} className="contacto-item">
              <div className="contacto-info">
                <h3 className="contacto-nombre">{contacto.nombre}</h3>
                <p className="contacto-detalle">{contacto.correo}</p>
                <p className="contacto-detalle">{contacto.telefono}</p>
              </div>
              <button
                className="btn-eliminar"
                onClick={() => onEliminar(contacto.correo)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ListaContactos;
