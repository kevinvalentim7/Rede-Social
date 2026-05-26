import "./styles/styles.css";
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "./api/key"; 

function CadastraPost({ fechar }) {

  const [conteudoPost, setConteudoPost] = useState("");
  const [titulo, setTitulo] = useState("");

  async function cadastrarPost() {

    try {

      const docRef = await addDoc(collection(db, "posts"), {
        titulo: titulo,
        conteudo: conteudoPost,
        data: new Date()
      });

      console.log("Post criado com ID:", docRef.id);

      setTitulo("");
      setConteudoPost("");

      fechar(false);

    } catch (error) {

      console.log("Erro:", error);

    }
  }

  return(
    <div className="overlay">

      <div className="cadastraPost">

        <div>

          <button
            className="botaoFechar"
            onClick={() => fechar(false)}
          >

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

          <p
            className="titulo"
            style={{color: "black", marginTop: "-70px"}}
          >
            FAÇA UM POST
          </p>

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

        <button onClick={cadastrarPost}>
          <p>Postar</p>
        </button>

      </div>

    </div>
  );
}

export default CadastraPost;