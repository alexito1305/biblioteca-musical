import { useState, useCallback } from 'react';
import axios from 'axios';

const useFetch = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Esta función recibirá la URL completa cuando queramos disparar la petición
  const fetchData = useCallback( async (url) => {
    if (!url) return;
    
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(url);
      
      // Añadimos el delay de 3 segundos que querías para ver el Spinner
      setTimeout(() => {
        // Adaptado para la estructura de TheAudioDB (response.data.album)
        // Si no viene la propiedad album, guarda lo que venga o un arreglo vacío
        setData(response.data);
        setLoading(false);
      }, 3000);

    } catch (err) {
      console.error("Error en useFetch:", err);
      setError(err);
      setLoading(false);
    }
  }, []);

  // Retornamos los estados y la función para que cualquier componente los use
  return { data, loading, error, fetchData };
};

export default useFetch;