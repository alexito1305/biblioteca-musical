import React from 'react';

const AlbumCard = ({ song, onAddToPlaylist }) => {
  // Desestructuramos las propiedades del objeto 'song' que viene por props
  const {strArtist, strAlbum, strGenre, intYearReleased, strAlbumThumb, idAlbum} = song;

  return (
    <article 
      style={{ 
        border: "1px solid #ccc", 
        padding: "15px", 
        borderRadius: "8px", 
        background: "#fff",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%" 
      }}
    >
      <div>
        <img 
          src={strAlbumThumb || "https://via.placeholder.com/150?text=Sin+Portada"} 
          alt={`Portada de ${strAlbum}`} 
          style={{ width: "100%", height: "auto", borderRadius: "5px", marginBottom: "10px" }}
        />
        <h3 style={{ fontSize: "1.1rem", margin: "10px 0 5px 0" }}>Artista: {strArtist}</h3>
        <p style={{ margin: "3px 0", fontSize: "0.95rem" }}><strong>Album:</strong> {strAlbum}</p>
        <p style={{ margin: "3px 0", fontSize: "0.95rem" }}><strong>Género:</strong> {strGenre || "No especificado"}</p>
        <p style={{ margin: "3px 0", fontSize: "0.9rem", color: "#666" }}>
          <strong>Año de lanzamiento:</strong> {intYearReleased || "N/A"}
        </p>
      </div>

      <button 
        onClick={() => onAddToPlaylist(strAlbum, strArtist, idAlbum)}
        style={{ 
          marginTop: "15px",
          padding: "8px 12px", 
          borderRadius: "5px", 
          background: "#28a745", 
          color: "white", 
          border: "none", 
          cursor: "pointer",
          fontWeight: "bold",
          transition: "background 0.2s ease"
        }}
        onMouseOver={(e) => e.target.style.background = "#218838"}
        onMouseOut={(e) => e.target.style.background = "#28a745"}
      >
        + Agregar a la Playlist
      </button>
    </article>
  );
};

export default AlbumCard;