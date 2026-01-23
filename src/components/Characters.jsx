import { useEffect, useState } from "react";
import "../styles/characters.scss";
import { GetImagenFromPage } from "./GetImagenFromPage";

export function Characters({ data, onClick }) {
  const [imagen, setImages] = useState({});

  useEffect(() => {
    let isMounted = true;
    const loadImages = async ()=> {
      const newImages = {};
      for (const character of data){
        if(imagen[character.id]) continue;

        const url = await GetImagenFromPage({comicId: character.id});
        if(isMounted){
          newImages[character.id] = url;
        }
      }
      if(isMounted){
        setImages((prev) => ({...prev, ...newImages}));
      }
    };
    loadImages();
    return () => {
      isMounted = false;
    };
  }, [data]);

  
  return (
    <div className="characters">
      character
      {data.map((character) => {
        return (
          <div key={character.id}>
            <div className="caption">
              {character.title}
              
              { <img src={imagen[character.id]} alt={character.title} /> }
            </div>
          </div>
        );
      })}
    </div>
  );
}
