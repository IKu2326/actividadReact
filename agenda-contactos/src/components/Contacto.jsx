import React from 'react';

const Contacto = ({ contacto, onEliminar }) => {
  const { nombre, correo, telefono } = contacto;

  return (
    <div >
      <p><strong>Nombre:</strong> {nombre}</p>
      <p><strong>Correo:</strong> {correo}</p>
      <p><strong>Teléfono:</strong> {telefono}</p>
      <button onClick={() => onEliminar(correo)}>Eliminar</button>
    </div>
  );
};

export default Contacto;
