import "./styles/styles.css"

function CadastraPost({tituloPost}){
    return(
        <div>
            <button><p style={{color: "red", fontFamily: "arial", fontWeight: "bold", fontSize: "20px"}}>X</p></button>
            <p>FAÇA UM POST</p>
            <input type="text" value={tituloPost}/>
            <input type="text" value={conteudoPost} />
            <button><p>Postar</p></button>
        </div>
    )
}