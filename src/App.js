import React, { useEffect, useState, useCallback } from "react";
import Header from "./components/Header";
import Song from "./components/Song";
import Footer from "./components/Footer";
import "./index.css";
import Collection from "./components/Collection";
import SearchResults from "./components/SearchResults";
import SearchBar from "./components/SearchBar";
import AlbumCard from "./components/Collection/albumCard";
import { Route, Routes } from "react-router-dom";
import AlbumDetails from "./components/AlbumDetails";
import useFetch from "./hooks/useFetch";
import { ThemeProvider } from "styled-components";
import Theme from "./theme";
import GlobalStyles from "./theme/GlobalStyles";
import { AppLoading, AppSpinner, AppContainer } from "./appsStyles";

function App() {
  const [playlist, setPlaylist] = useState([]);

  //Inicializamos el custum Hook renombramos 'data' como 'searchSong' para no tener que cambiar el resto delcódigo
  const { data: searchSong, loading, fetchData } = useFetch();

  //La función de búsqueda ahora solo construye la URL y llama al Hook
  const fetchSearch = useCallback((artistName) => {
    if (!artistName || !artistName.trim()) return;
    
    const url = `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(artistName)}`;
    fetchData(url); // El hook se encarga de todo todo lo demás (loading, axios, delay)
  }, [fetchData]);

  // Buscamos un artista por defecto al cargar la página por primera vez
  useEffect(() => {
    fetchSearch("coldplay");
  }, [fetchSearch]);

  // Manejador para agregar a la lista
  const handleAddToPlaylist = (albumName, artistName, idAlbum) => {
    const newPlaylistItem = {
      id: Date.now(), 
      idAlbum: idAlbum,
      album: albumName,
      artist: artistName
    };
    setPlaylist([...playlist, newPlaylistItem]);
  };

  //Manejador para quitar de la lista que pasaremos a Collection
  const handleRemoveFromPlaylist = (idToRemove) => {
    setPlaylist(playlist.filter(item => item.id !== idToRemove));
  };

  return (
    <ThemeProvider theme={Theme}>
      <GlobalStyles />
      <div className="App">
        <Header appName="Biblioteca Musical de Alex_AB" />
        
        <Routes>
          <Route path="/" element={
            <>
            {/*Insertamos SearchBar y le pasamos la función de búsqueda */}
            <SearchBar onSearchCallback={fetchSearch} />

            {/*Si está cargando muestra el Spinner, si no, muestra los resultados */}
            {loading ? (
              <AppLoading>
                <div className="spinner"></div>
                <AppSpinner>Buscando discografía...</AppSpinner>
              </AppLoading>
            ) : (
            searchSong && searchSong.album === null ? (
              <AppContainer>
                ⚠️ El artista buscado no existe en la base de datos o no tiene álbumes registrados.
              </AppContainer>
            ) : (
            <SearchResults 
                searchSong={searchSong?.album?.map((song) => (
                  <AlbumCard 
                    key={song.idAlbum || song.idArtist} 
                    song={song} 
                    playlist={playlist}
                    onAddToPlaylist={() => handleAddToPlaylist(song.strAlbum, song.strArtist, song.idAlbum)}  
                  />
                ))}
              />
            ))}

            {/*Inyectamos los estados y funciones al componente Collection */}
            <Collection 
              playlist={playlist} 
              onRemoveFromPlaylist={handleRemoveFromPlaylist} 
            />
            
            <Song value=" " />
            </>
          }/>
            <Route path="/album/:idAlbum" element={<AlbumDetails />} />
        </Routes>
        
        <Footer footerMsg="Al usar este sitio aceptas nuestros términos de uso y nuestra política de privacidad." />
      </div>
    </ThemeProvider>
  );
}

export default App;