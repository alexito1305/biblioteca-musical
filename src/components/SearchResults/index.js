import React, { Fragment } from 'react';

const SearchResults = ({searchSong}) => {
  
  return (
    <Fragment>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
         <fieldset style={{ borderRadius: "10px", border: "2px solid #ccc", padding: "20px" }}>
            <legend style={{ padding: "0 10px" }}>
              <h2>Álbumes del Artista</h2>
            </legend>
            
            {/* 🛠️ Contenedor Grid: Aquí es donde ocurre la magia de las 4 columnas */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)", /* Fuerza las 4 columnas de igual tamaño */
              gap: "20px",                           /* Espaciado entre las tarjetas */
              marginTop: "15px"
            }}>
               {searchSong}
            </div>
            
          </fieldset>
      </div>
    </Fragment>
  );
}

export default SearchResults;
 