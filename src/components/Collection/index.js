import React from 'react';
import "./index.css";
import { Link } from 'react-router-dom';

// Recibimos la playlist y la función para eliminar desde App.js mediante props
const Collection = ({ playlist=[], onRemoveFromPlaylist }) => {
  
  return (
    <div style={{ 
      maxWidth: "1200px", 
      margin: "40px auto", 
      padding: "20px"
    }}>
      <fieldset style={{ borderRadius: "10px", border: "2px solid #ccc", padding: "20px", background: "#fff" }}>
        <legend style={{ padding: "0 10px" }}>
          <h2>🎵 Mi Playlist Seleccionada ({playlist.length})</h2>
        </legend>
        
        {playlist.length === 0 ? (
          <p style={{ color: "#777", fontStyle: "italic", textAlign: "center", padding: "20px 0" }}>
            Aún no has agregado álbumes a tu playlist. ¡Haz clic en "+ Agregar a la Playlist" arriba!
          </p>
        ) : (
          <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
            {playlist.map((item) => (
              <li 
                key={item.id} 
                style={{ 
                  padding: "15px 20px", 
                  borderBottom: "1px solid #eee", 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center",
                  background: "#f9f9f9",
                  marginBottom: "8px",
                  borderRadius: "6px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
                }}
              >
                <div>
                  <strong style={{ color: "#28a745", fontSize: "1.05rem" }}>{item.album}</strong> 
                  <span style={{ color: "#666", marginLeft: "10px" }}>— {item.artist}</span>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>

                  <Link 
                    to={`/album/${item.idAlbum}`} 
                    style={{
                      background: "#17a2b8", /* Azul informativo */
                      color: "white",
                      textDecoration: "none",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      fontWeight: "bold",
                      display: "inline-block"
                    }}
                  >
                    Detalles
                  </Link>

                {/* Botón para remover el elemento usando la función del padre */}
                <button 
                  onClick={() => onRemoveFromPlaylist(item.id)}
                  style={{
                    background: "#dc3545",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: "bold"
                  }}
                >
                  Quitar
                </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </fieldset>
    </div>
  );
};

export default Collection;