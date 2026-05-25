import "./styles/styles.css"
import { useState } from "react";

function CadastraPost({ fechar }){

   const [conteudoPost, setConteudoPost] = useState("");
   const [titulo, setTitulo] = useState("");

    return(
        <div className="overlay">

            <div className="cadastraPost">

                <div>
                <button className="botaoFechar" onClick={() => fechar(false)}>
                    <p
                      style={{
                        color: "red",
                        fontFamily: "arial",
                        fontWeight: "bold",
                        fontSize: "40px"
                      }}
                    >
                      X
                    </p>
                </button>

                <p className="titulo" style={{color: "black", marginTop: "-70px"}}>FAÇA UM POST</p>
                
                </div>
                <input
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Título"
                />

                <input
                  type="text"
                  value={conteudoPost}
                  onChange={(e) => setConteudoPost(e.target.value)}
                  placeholder="Conteúdo"
                />

                <button>
                  <p>Postar</p>
                </button>

            </div>

        </div>
    )
}

export default CadastraPost;