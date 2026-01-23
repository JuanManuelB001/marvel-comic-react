

import { urlData } from "../config/constants";

export  async function GetImagenFromPage({comicId}){
    //OPTENER IMAGEN
    try{
        const res = await fetch(`${urlData}/issues/${comicId}`);
        if(!res.ok) throw new Error("Error al obtener el issuesId");
        const data = await res.json();
        console.log(`data ${data.cover.path}.${data.cover.extension}`);
        return `${data.cover.path}.${data.cover.extension}`;
    }catch(error){
        console.log(error);

    }
}