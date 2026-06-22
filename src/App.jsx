import './App.css';
import Perfil from "./components/Perfil/Perfil.jsx";
import fotoPerfil from "./assets/foto_proa.jpeg";
import CardProduto from "./components/CardProduto/CardProduto.jsx";
import fotoProduto from "./assets/produto.png";
import ListaUsuarios from "./components/ListaUsuarios/ListaUsuarios.jsx";
import PostComp from './components/PostComp/PostComp.jsx';
import Comentario from './components/Comentario/Comentario.jsx';
import ListaComentarios from './components/ListaComentarios/ListaComentarios.jsx';
import CardComImagem from './components/CardComImagem.jsx';
import TabelaSimples from './components/TabelaSimples/TabelaSimples.jsx';
import Aluno from './components/Aluno/Aluno.jsx';
import Menu from './components/Menu/Menu.jsx';
import LayoutComp from './components/LayoutComp/LayoutComp.jsx';
import imgLayout from './assets/layout.png';

function App() {
  return (
    <>
      <h2>Exercício 01</h2>
      <Perfil nome="Enzo Une" email="contato.enzoune@gmail.com" src={fotoPerfil} alt="Foto de Perfil com a camisa do Proa" />
      <br />
      <CardProduto produto="QCY H3" preco="349,90" imagem={fotoProduto} descricao="Headphone Bluetooth QCY H3, a solução perfeita para quem busca qualidade de áudio superior, cancelamento de ruído eficiente e conforto, tudo isso por um ótimo custo-benefício." />
      <br />
      <h2 className="exercicio">Exercício 03</h2>
      <ListaUsuarios nomeLista="Lista de Usuários" usuario1="Enzo Une" usuario2="Gabriel Henrique" usuario3="Gabriel Regis" usuario4="Julia Fernandes" usuario5="Luana Miron" usuario6="Lucas Moreira" usuario7="Saira Silva" usuario8="Thiago Jesus" />
      <br />
      <PostComp src={fotoPerfil} titulo="Sobre mim" autor="Enzo Une" conteudo={
        <>
          Sou um estudante dedicado de Engenharia da Computação na FMU, com previsão de conclusão em 2028.
          <br />
          Tenho um forte interesse em programação, análise de dados, automação de tarefas e back-end. Durante meu curso técnico em mecatrônica, desenvolvi um projeto de coleira inteligente para pets, chamado Puppty, como parte do meu Trabalho de Conclusão de Curso (TCC).
          <br />
          Sou fluente em inglês, e possuo conhecimentos em programação Python, C e JavaScript, além de habilidades em Excel. Gosto de trabalhar tanto individualmente quanto em equipe, e tenho uma paixão por resolver enigmas e puzzles, sempre em busca de soluções inovadoras para problemas complexos.
        </>
      }
      />
      <br />
      <h2 className="exercicio">Exercício 05</h2>
      <Comentario autor="Enzo Une" mensagem="Sou um desenvolvedor em formação com raízes sólidas em Mecatrônica (Etec) e foco atual em Engenharia da Computação (FMU) e capacitação pelo Instituto PROA. Minha jornada entre o hardware e o software me deu uma paixão genuína por resolução de problemas complexos e arquitetar soluções tecnológicas eficientes e impactantes." />
      <br />
      <ListaComentarios />
      <br />
      <CardComImagem />
      <br />
      <TabelaSimples />
      <br />
      <Aluno nome="Enzo Une" nota="8" />
      <br />
      <h2>Exercício 09</h2>
      <Menu menu1="Início" menu2="Produto" menu3="Sobre" menu4="Contato" />
      <br />
      <LayoutComp nav1="Início" nav2="Produto" nav3="Sobre" nav4="Contato" titulo="BusSense" paragrafo={
        <>
          A BusSense é uma solução de tecnologia assistiva criada para aumentar a autonomia de pessoas com deficiência visual no transporte público. 
          <br/>
          <br/>
          Nosso sistema integra dados em tempo real da API Olho Vivo (SPTrans) com um dispositivo wearable inteligente, fornecendo sinais táteis e sonoros que auxiliam o usuário durante seus deslocamentos urbanos.
          <br/>
          <br/>
          O projeto nasceu com o propósito de transformar dados urbanos em acessibilidade, inclusão e segurança.
        </>
      } img = {imgLayout} produto = "SenseBand" descricao = "Disposito que auxilia pessoas com deficiência visual a identificar o ônibus, por meio de uma vibração emitida pela SenseBand em seu pulso."
      />
      <br />
    </>
  )
}

export default App