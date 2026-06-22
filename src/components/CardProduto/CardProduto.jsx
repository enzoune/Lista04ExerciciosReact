import './CardProduto.css';
// import fotoProduto from "../../assets/produto.png";

function CardProduto(props) {
    return (
        <>
            <h2>Exercício 02</h2>
            <section>
                <div className="cardProduto">
                    <div className="img">
                        <img src={props.imagem} alt={props.alt} />
                    </div>
                    <h4>{props.produto}</h4>
                    <p>{props.descricao}</p>
                    <div className="compra">
                        <p>R$ {props.preco}</p>
                        <div className="btn">
                            <button>Comprar</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default CardProduto