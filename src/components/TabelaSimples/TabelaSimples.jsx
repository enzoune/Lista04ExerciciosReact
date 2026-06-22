// import ListaUsuarios from "./ListaUsuarios/ListaUsuarios";
import './TabelaSimples.css';

function TabelaSimples() {
    return (
        <>
            <h2>Exercício 07</h2>
            <div className="tabelaSimples">
                <div className="contornoTabela">
                    <table>
                        <thead>
                            <tr>
                                <th>Aluno</th>
                                <th>Função</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Enzo</td>
                                <td>Dev Back-end & Financeiro</td>
                            </tr>
                            <tr>
                                <td>Gabriel Henrique</td>
                                <td>Dev Full-Stack</td>
                            </tr>
                            <tr>
                                <td>Gabriel Regis</td>
                                <td>Dev Full-Stack</td>
                            </tr>
                            <tr>
                                <td>Julia Fernandes</td>
                                <td>Scrum Master & UI/UX Designer</td>
                            </tr>
                            <tr>
                                <td>Luana Miron</td>
                                <td>Falaceiar</td>
                            </tr>
                            <tr>
                                <td>Lucas Moreira</td>
                                <td>Dev Full Stack</td>
                            </tr>
                            <tr>
                                <td>Saira Silva</td>
                                <td>Dev Full-Stack & Marketing</td>
                            </tr>
                            <tr>
                                <td>Thiago Jesus</td>
                                <td>Dev Full-Stack & Product Owner</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={2}>BusSense</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            {/* <ListaUsuarios nomeLista="Lista" usuario1="Python" usuario2="React" usuario3="C" usuario4="HTML" usuario5="CSS" usuario6="JavaScript" usuario7="Arduino" /> */}
        </>
    );
}

export default TabelaSimples;