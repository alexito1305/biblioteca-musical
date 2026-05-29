import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';

const AlbumDetails = () => {
  const { idAlbum } = useParams(); // Catapulta el :idAlbum que viene en la URL
  const navigate = useNavigate();   // Para poder regresar a la página principal
  
 // Consumimos el Hook. Renombramos 'data' como 'apiResponse' para procesarla fácilmente
  const { data: apiResponse, loading, fetchData } = useFetch();

  useEffect(() => {
    const url = `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${idAlbum}`;
    fetchData(url); // El hook se encarga del Axios, del loading del retraso de 3 segundos
  }, [idAlbum, fetchData]);

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Cargando detalles...</p>;
  }

  const albumDetails = apiResponse?.album && apiResponse.album.length > 0 ? apiResponse.album[0] : null;

  if (!albumDetails) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No se encontró información de este álbum.</p>;
  }

  // Desestructuramos datos extra que ofrece la API para detalles
  const { strArtist, strAlbum, strDescription, strGenre, strStyle, intYearReleased, strAlbumThumb } = albumDetails;

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px", background: "#fff", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <button 
        onClick={() => navigate('/')} 
        style={{ padding: "8px 16px", marginBottom: "20px", cursor: "pointer", background: "#007bff", color: "white", border: "none", borderRadius: "5px" }}
      >
        ← Volver a la Playlist
      </button>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <img 
          src={strAlbumThumb || "https://via.placeholder.com/300?text=Sin+Portada"} 
          alt={strAlbum} 
          style={{ width: "300px", height: "auto", borderRadius: "8px" }} 
        />
        <div style={{ flex: 1, minWidth: "300px" }}>
          <h1 style={{ margin: "0 0 10px 0", color: "#333" }}>{strAlbum}</h1>
          <h3 style={{ color: "#28a745", margin: "0 0 20px 0" }}>Artista: {strArtist}</h3>
          
          <p><strong>Año:</strong> {intYearReleased}</p>
          <p><strong>Género:</strong> {strGenre || "N/A"}</p>
          <p><strong>Estilo:</strong> {strStyle || "N/A"}</p>
        </div>
      </div>

      <div style={{ marginTop: "30px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
        <h3>Biografía / Descripción del Álbum:</h3>
        <p style={{ lineHeight: "1.6", color: "#555", textAlign: "justify" }}>
          {strDescription || "No hay una descripción disponible para este álbum en este momento."}
        </p>
      </div>
    </div>
  );
};

export default AlbumDetails;

