import React from 'react';
import { AlbumCardArticle, AlbumCardContainer, AlbumCardButton } from './albumCardStyles';

const AlbumCard = ({ song, onAddToPlaylist, playlist = [] }) => {
  // Desestructuramos las propiedades del objeto 'song' que viene por props
  const {strArtist, strAlbum, strGenre, intYearReleased, strAlbumThumb, idAlbum} = song;

  const isAlreadyInPlaylist = playlist.some(item => item.idAlbum === idAlbum);

  return (
    <AlbumCardArticle>
      <AlbumCardContainer>
        <img 
          src={strAlbumThumb || "https://via.placeholder.com/150?text=Sin+Portada"} 
          alt={`Portada de ${strAlbum}`}/>
        <h3>Artista: {strArtist}</h3>
        <p><strong>Album:</strong> {strAlbum}</p>
        <p><strong>Género:</strong> {strGenre || "No especificado"}</p>
        <p className='lanzamiento'>
          <strong>Año de lanzamiento:</strong> {intYearReleased || "N/A"}
        </p>
      </AlbumCardContainer>

      <AlbumCardButton 
        onClick={() => onAddToPlaylist(strAlbum, strArtist, idAlbum)}
        disabled={isAlreadyInPlaylist}
      >{isAlreadyInPlaylist ? '✓ Ahora en Playlist' : '+ Agregar a la Playlist'}
      </AlbumCardButton>
    </AlbumCardArticle>
  );
};

export default AlbumCard;