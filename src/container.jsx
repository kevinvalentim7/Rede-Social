function Container({ tituloPost, conteudoPost, dataPost}){
    return(
        <div>
            <h1>{tituloPost}</h1>
            <p>{conteudoPost}</p>
            <p>{dataPost}</p>
        </div>
    )
}

export default Container;