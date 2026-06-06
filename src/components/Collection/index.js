import React from 'react';
import "./index.css";
import { CollectionContainer, CollectionField, CollectionPlaylistTitle, CollectionPlaylistWarn,
        CollectionUl, CollectionList, CollectionItems, CollectionAlbumContainer, CollectionLink,
        CollectionButtonQuitar } from './collectionStyles';

// Recibimos la playlist y la función para eliminar desde App.js mediante props
const Collection = ({ playlist=[], onRemoveFromPlaylist }) => {
  
  return (
    <CollectionContainer>
      <CollectionField>
        <legend style={{ padding: "0 10px" }}>
          <CollectionPlaylistTitle>🎵 Mi Playlist Seleccionada ({playlist.length})</CollectionPlaylistTitle>
        </legend>
        
        {playlist.length === 0 ? (
          <CollectionPlaylistWarn>
            Aún no has agregado álbumes a tu playlist. ¡Haz clic en "+ Agregar a la Playlist" arriba!
          </CollectionPlaylistWarn>
        ) : (
          <CollectionUl>
            {playlist.map((item) => (
              <CollectionList key={item.id}>
                <CollectionItems>
                  <strong>{item.album}</strong> 
                  <span>— {item.artist}</span>
                </CollectionItems>

                <CollectionAlbumContainer>

                  <CollectionLink to={`/album/${item.idAlbum}`}>
                    Detalles
                  </CollectionLink>

                  {/* Botón para remover el elemento usando la función del padre */}
                  <CollectionButtonQuitar 
                    onClick={() => onRemoveFromPlaylist(item.id)}
                  >Quitar
                  </CollectionButtonQuitar>
                </CollectionAlbumContainer>
              </CollectionList>
            ))}
          </CollectionUl>
        )}
      </CollectionField>
    </CollectionContainer>
  );
};

export default Collection;