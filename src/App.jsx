import rede from "./assets/rede.png"
import "./styles/styles.css"
import { useState } from "react";
import Container from "./container";

function App(){
  
  const [tituloPost, setTituloPost] = useState("");
  const [conteudoPost, setConteudoPost] = useState("");
  const [dataPost, setDataPost] = useState("");

  return(
    <div>
    <div className="container1">
      <img className="imagem" src={rede} alt="Rede Social"/>
      <h1 className="titulo">ATIVIDADE REDE SOCIAL</h1>
    </div>

    <div className="container2">
      <button><p className="textoBotao">POST</p></button>
    </div>

    <div className="container3">
      <Container tituloPost={tituloPost} conteudoPost={conteudoPost} dataPost={dataPost} />
    </div>

    </div> 
  )
}

export default App;