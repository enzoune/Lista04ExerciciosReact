import './ListaUsuarios.css';

function ListaUsuarios(props) {
    return (
        <>
        <div className="tituloLista"><h4>{props.nomeLista}</h4></div>
        <div className="listaUsuarios">
            <ul>
                <li>{props.usuario1}</li>
                <li>{props.usuario2}</li>
                <li>{props.usuario3}</li>
                <li>{props.usuario4}</li>
                <li>{props.usuario5}</li>
                <li>{props.usuario6}</li>
                <li>{props.usuario7}</li>
                <li>{props.usuario8}</li>
            </ul>
        </div>
        </>
    );
}

export default ListaUsuarios;