import './PostComp.css';

function PostComp(props) {
    return (
        <>
            <h2>Exercício 04</h2>
            <section>
                <div className="post">
                    <div className="imgFundoPerfilPost">
                        <img src={props.src} alt={props.alt} />
                    </div>
                    <div className="aboutMe">
                        <h4>{props.titulo}</h4>
                        <p>{props.conteudo}</p>
                        <p><strong>Autor: </strong>{props.autor}</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default PostComp