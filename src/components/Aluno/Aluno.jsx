import './Aluno.css';

function Aluno(props) {
    return (
        <>
            <h2>Exercício 08</h2>
            <section>
                <div className="aluno">
                    <h4>Nome: <span>{props.nome}</span></h4>
                    <p><strong>Nota: </strong> {props.nota}</p>
                    <p><strong>Situação do aluno: </strong>{props.nota < 6 ? <span className='reprovado'>Reprovado!</span> : <span className='aprovado'>Aprovado!</span>}</p>
                </div>
            </section>
        </>
    );
}

export default Aluno