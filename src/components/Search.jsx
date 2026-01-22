import { useState } from "react";
import "../styles/search.scss";
import { Data as urldata } from "../Data/Data";
import { Characters } from "./Characters";
export function Search() {
  const [characterName, setCharacterName] = useState("");
  const [CharacterData, setCharacterData] = useState(null);
  const [comicData, setComicData] = useState(null);

  const handleSubmit = (event) => {
    //IMPLEMENTAR DESPUES
    event.preventDefault();

    getCharacterData();

    //DATOS
    //const data = urldata("/health"+"/"+characterName).then((data) => console.log(data)); // VALIDAR LA CONEXION CON LA API
    const data = urldata(`/search/issues?q=${characterName}&limit=100`)
      .then((results) => {
        setCharacterData(results);
        console.log(results);
      }).catch((error)=> {console.log("There was an Error, " + error)});
  };

  const getCharacterData = () => {
    setCharacterData(null);
    setComicData(null);
  };

  const handleChange = (event) => {
    // GUARDAR VALRO EN INPUT

    setCharacterName(event.target.value);
  };

  const handleReset = () => {
    // IMPLEMENTAR DESPUES
  };

  const getComicData = () =>{
    // TODO IMPLEMETS
  }

  return (
    <div>
      <form className="search" onSubmit={handleSubmit}>
        <label htmlFor="person">Search a Character: </label>
        <input
          type="text"
          id="person"
          name="person"
          placeholder="ENTER CHARACTER"
          onChange={handleChange}
        />

        <div className="buttons">
          <button type="submit">Get Character Data</button>
          <button type="reset" className="reset" onClick={handleReset}>
            Reset{" "}
          </button>
        </div>
      </form>
     {
  !comicData && CharacterData?.items[0]  && (
    <Characters
      data={CharacterData.items}
      onClick={getComicData}
    />
  )
}
    </div>
  );
}
