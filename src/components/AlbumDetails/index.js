import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';
import { AlbumDetailsAlineacion, AlbumDetailsContainer, AlbumDetailsButtonBack, AlbumDetailsImg,
        AlbumDetailsTitle, AlbumDetailsArtist, AlbumDetailsDescripContainer, AlbumDetailsDescrip } from './albumDetailsStyles';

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
    return <AlbumDetailsAlineacion>Cargando detalles...</AlbumDetailsAlineacion>;
  }

  const albumDetails = apiResponse?.album && apiResponse.album.length > 0 ? apiResponse.album[0] : null;

  if (!albumDetails) {
    return <AlbumDetailsAlineacion>No se encontró información de este álbum.</AlbumDetailsAlineacion>;
  }

  // Desestructuramos datos extra que ofrece la API para detalles
  const { strArtist, strAlbum, strDescription, strGenre, strStyle, intYearReleased, strAlbumThumb } = albumDetails;

  return (
    <AlbumDetailsContainer>
      <AlbumDetailsButtonBack 
        onClick={() => navigate('/')} 
      >← Volver a la Playlist
      </AlbumDetailsButtonBack>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <AlbumDetailsImg
          src={strAlbumThumb || "https://via.placeholder.com/300?text=Sin+Portada"} 
          alt={strAlbum} 
        />
        <div style={{ flex: 1, minWidth: "300px" }}>
          <AlbumDetailsTitle>{strAlbum}</AlbumDetailsTitle>
          <AlbumDetailsArtist>Artista: {strArtist}</AlbumDetailsArtist>
          <p><strong>Año:</strong> {intYearReleased}</p>
          <p><strong>Género:</strong> {strGenre || "N/A"}</p>
          <p><strong>Estilo:</strong> {strStyle || "N/A"}</p>
        </div>
      </div>

      <AlbumDetailsDescripContainer>
        <AlbumDetailsTitle>Biografía / Descripción del Álbum:</AlbumDetailsTitle>
        <AlbumDetailsDescrip>
          {strDescription || "No hay una descripción disponible para este álbum en este momento."}
        </AlbumDetailsDescrip>
      </AlbumDetailsDescripContainer>
    </AlbumDetailsContainer>
  );
};

export default AlbumDetails;

