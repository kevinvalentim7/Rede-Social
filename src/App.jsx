  import rede from "./assets/rede.png"
  import "./styles/styles.css"
  import { useState } from "react";
  import Container from "./container";
  import CadastraPost from "./cadastraPost";

  function App(){
    
    const [tituloPost, setTituloPost] = useState("");
    const [conteudoPost, setConteudoPost] = useState("");
    const [dataPost, setDataPost] = useState("");
    const [mostrarCadastraPost, setMostrarCadastraPost] = useState(false);

    return(
      <div>
      <div className="container1">
        <img className="imagem" src={rede} alt="Rede Social"/>
        <h1 className="titulo">ATIVIDADE REDE SOCIAL</h1>
      </div>

      <div className="container2">
        <button onClick={() => setMostrarCadastraPost(true)}>
          <p className="textoBotao">POST</p>
        </button>
      </div>

      {mostrarCadastraPost && (
        <CadastraPost 
          tituloPost={tituloPost}
          conteudoPost={conteudoPost}
          dataPost={dataPost}
          fechar={setMostrarCadastraPost}
        />
      )}

      <div className="container3">
        <Container tituloPost={tituloPost} conteudoPost={conteudoPost} dataPost={dataPost} />
      </div>

      </div> 
    )
  }

  export default App;