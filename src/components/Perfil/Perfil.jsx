import './Perfil.css';

function Perfil(props) {
    return (
        <>
            <section>
                <div className="cardPerfil">
                    <div className="imgFundoPerfil">
                        <img src={props.src} alt={props.alt} />
                    </div>
                    <div className="info">
                        <h4>{props.nome}</h4>
                        <p>{props.email}</p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Perfil