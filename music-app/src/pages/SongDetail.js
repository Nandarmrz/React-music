import React from "react";
import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

const SongDetail = () => {

  const { id } = useParams();

  const url = `https://www.theaudiodb.com/api/v1/json/123/album.php?m=${id}`;

  const {
    data,
    loading,
    error
  } = useFetch(url);

  if (loading){
    return <p>Cargando...</p>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/">Volver</Link>
      </div>
    );
  }

  const albumData = data?.album;
  const album =Array.isArray(albumData)
  ? albumData [0] : albumData;

  if (!album){
    return (
      <div>
        <p>Album no encontrado</p>
        <Link to="/">Volver</Link>
      </div>
    );
  }

  return (

    <div>

      <Link to="/"> Volver</Link>

      <h1>{album.strAlbum}</h1>

      {album.strAlbumThumb && (
      <img
        src={album.strAlbumThumb}
        alt={album.strAlbum}
        width="250"
      />
    )}

      <p><strong>Artista:</strong> {album.strArtist}</p>

      <p><strong>Año:</strong> {album.intYearReleased}</p>

      <p><strong>Genero:</strong> {album.strGenre}</p>

      <p>{album.strDescriptionEN}</p>

    </div>

  );
};

export default SongDetail;