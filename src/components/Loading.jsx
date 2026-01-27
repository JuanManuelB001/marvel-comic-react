
import loading from "../images/loadingPage.png";
import "../styles/loading.scss"
export function Loading(){
    return(
        <div className="containerLoading">
            <div className="loading">
                <img src={loading}    alt="LoadingPage.png" />
            <p>Cargando...</p>
            </div>
        </div>
    );
}