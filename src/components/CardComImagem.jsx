import Perfil from './Perfil/Perfil';
import fotoPerfil from '../assets/foto_proa.jpeg';

function CardComImagem(props) {
    return (
        <>
            <h2>Exercício 06</h2>
            <Perfil src={fotoPerfil} alt="Foto de perfil Enzo Une" nome="Enzo Une" email="Estudante de Engenharia da Computação | Técnico em Mecatrônica | Proano"/>
        </>
    );
}

export default CardComImagem;