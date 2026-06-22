import './Comentario.css';

function Comentario(props) {
    return (
        <>
            <section>
                <div className="comentario">
                    <h4>{props.autor}</h4>
                    <p>{props.mensagem}</p>
                </div>
            </section>
        </>
    );
}

export default Comentario;