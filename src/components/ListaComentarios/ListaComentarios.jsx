import Comentario from "../Comentario/Comentario.jsx";
import './ListaComentarios.css';

function ListaComentarios(props) {
    return (
        <>
        <div className="listaComentarios">
            <h4>Lista de Comentários</h4>
            <Comentario mensagem = "Lógica de Programação"/>
            <Comentario mensagem = "Desenvolvedor Full-Stack"/>
            <Comentario mensagem = "Estágio"/>
            <Comentario mensagem = "Estudante de Engenharia da Computação"/>
            <Comentario mensagem = "Em busca de novos aprendizados"/>
            <Comentario mensagem = "Trabalho em Equipe"/>
            <Comentario mensagem = "Comunicação"/>
        </div>
        </>
    );
}

export default ListaComentarios;