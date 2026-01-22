import "../styles/characters.scss"

export function Characters({data, onClick}){
    return(
        <div className="characters">
            character
            {
                data.map((character)=>{
                    return(
                        <div key={character.id} >
                            <div className="caption">
                                
                            </div>
                        </div>
                        
                    )
                })
            }
        </div>
    );
}