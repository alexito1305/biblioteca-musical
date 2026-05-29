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
    fetchSearch("Daft Punk");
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
    <div className="App">
      <Header appName="Biblioteca Musical de Alex_AB" />
      
      <Routes>
        <Route path="/" element={
          <>
          {/*Insertamos SearchBar y le pasamos la función de búsqueda */}
          <SearchBar onSearchCallback={fetchSearch} />

          {/*Si está cargando muestra el Spinner, si no, muestra los resultados */}
          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "40px 0" }}>
              <div className="spinner"></div>
              <p style={{ marginTop: "10px", color: "#555" }}>Buscando discografía...</p>
            </div>
          ) : (
          searchSong && searchSong.album === null ? (
            <div style={{
              maxWidth: "1200px",
              margin: "20px auto",
              padding: "20px",
              textAlign: "center",
              background: "#fff3cd", /* Fondo amarillo de advertencia sutil */
              color: "#856404",      /* Texto café/oscuro combinable */
              border: "1px solid #ffeeba",
              borderRadius: "8px",
              fontWeight: "bold",
              boxShadow: "0 4px 6px rgba(0,0,0,0.02)"
            }}>
              ⚠️ El artista buscado no existe en la base de datos o no tiene álbumes registrados.
            </div>
          ) : (
          <SearchResults 
              searchSong={searchSong?.album?.map((song) => (
                <AlbumCard 
                  key={song.idAlbum || song.idArtist} 
                  song={song} 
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
  );
}

export default App;