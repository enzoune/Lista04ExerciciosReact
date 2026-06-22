import './LayoutComp.css';

function LayoutComp(props) {
    return (
        <>
            <h2>Exercício 10</h2>
            <section>
                <div className="layout">
                    <header className="layoutHeader">
                        <nav>
                            <ul>
                                <li><a href="#">{props.nav1}</a></li>
                                <li><a href="#">{props.nav2}</a></li>
                                <li><a href="#">{props.nav3}</a></li>
                                <li><a href="#">{props.nav4}</a></li>
                            </ul>
                        </nav>
                    </header>
                    <main className="layoutMain">
                        <img src={props.img} alt={props.alt} />
                        <h4>{props.titulo}</h4>
                        <p>{props.paragrafo}</p>
                        <div className="caixa">
                            <h5>{props.produto}</h5>
                            <p>{props.descricao}</p>
                            <div className="btn">
                                <button>Saiba mais</button>
                            </div>
                        </div>
                    </main>
                    <footer className="layoutFooter">
                        <p>&copy; Enzo Une - 2026</p>
                    </footer>
                </div>
            </section>
        </>
    );
}

export default LayoutComp;