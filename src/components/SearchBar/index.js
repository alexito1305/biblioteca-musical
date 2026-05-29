import React, { useState } from 'react';

const SearchBar = ({ onSearchCallback }) => {
  const [value, setValue] = useState(''); // Estado local para el input

  // Actualiza el estado local mientras el usuario escribe
  const handleInputChange = (e) => {
    setValue(e.target.value);
  };

  // Esta función se ejecuta SOLO cuando se da clic en "Buscar" o se presiona Enter
  const handleSubmit = (e) => {
    e.preventDefault(); // Previene que se recargue la página
    if (onSearchCallback) {
      onSearchCallback(value); // Enviamos el término final a App.js
    }
  };

  return (
    <div style={{ textAlign: "center", margin: "20px 0" }}>    
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder='Busca un artista (ej: Gorillaz, Queen)...'
          style={{ padding: "10px", width: "300px", marginRight: "10px", borderRadius: "5px", border: "1px solid #ccc",display:"block", margin: "0 auto 15px auto"}}
        />
        
        <button 
          type="submit" 
          style={{ padding: "10px 20px", borderRadius: "5px", background: "#007bff", color: "white", border: "none", cursor: "pointer" }}
        >
          Buscar
        </button>
      </form>
    </div>
  );
};

export default SearchBar;