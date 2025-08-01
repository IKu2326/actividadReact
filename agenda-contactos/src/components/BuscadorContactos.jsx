import React from 'react';

const BuscadorContactos = ({ filtro, setFiltro }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Buscar por nombre o correo..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        style={{ padding: '5px', width: '100%' }}
      />
    </div>
  );
};

export default BuscadorContactos;
