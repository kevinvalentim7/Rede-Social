import rede from "./assets/rede.png";
import "./styles/styles.css";

import { useState, useEffect } from "react";

import Container from "./container";
import CadastraPost from "./cadastraPost";

import { collection, getDocs } from "firebase/firestore";
import { db } from "./api/key";

function App() {

  const [posts, setPosts] = useState([]);
  const [mostrarCadastraPost, setMostrarCadastraPost] = useState(false);

  async function buscarPosts() {

    try {

      const querySnapshot = await getDocs(collection(db, "posts"));

      const listaPosts = [];

      querySnapshot.forEach((doc) => {

        listaPosts.push({
          id: doc.id,
          ...doc.data()
        });

      });

      setPosts(listaPosts);

    } catch (error) {

      console.log("Erro ao buscar posts:", error);

    }
  }

  useEffect(() => {

    buscarPosts();

  }, []);

  return(
    <div>

      <div className="container1">

        <img
          className="imagem"
          src={rede}
          alt="Rede Social"
        />

        <h1 className="titulo">
          ATIVIDADE REDE SOCIAL
        </h1>

      </div>

      <div className="container2">

        <button onClick={() => setMostrarCadastraPost(true)}>
          <p className="textoBotao">
            POST
          </p>
        </button>

      </div>

      {mostrarCadastraPost && (

        <CadastraPost
          fechar={setMostrarCadastraPost}
        />

      )}

      <div className="container3">

        {
          posts.map((item) => (

            <Container
              key={item.id}
              tituloPost={item.titulo}
              conteudoPost={item.conteudo}
              dataPost={
                item.data?.toDate
                  ? item.data.toDate().toLocaleDateString("pt-BR")
                  : "Sem data"
              }
            />

          ))
        }

      </div>

    </div>
  );
}

export default App;