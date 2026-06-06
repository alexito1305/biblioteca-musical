import React, { useState } from 'react';
import { SearchBarContainer, SearchBarInput, SearchBarButton } from './searchBarStyles';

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
    <SearchBarContainer>    
      <form onSubmit={handleSubmit}>
        <SearchBarInput
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder='Busca un artista (ej: Gorillaz, Queen)...'
        />
        <SearchBarButton 
          type="submit" 
        >Buscar
        </SearchBarButton>
      </form>
    </SearchBarContainer>
  );
};

export default SearchBar;