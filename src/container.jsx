function Container({ tituloPost, conteudoPost, dataPost }) {

    return(
        <div className="containerPost">

            <h1>{tituloPost}</h1>

            <p>{conteudoPost}</p>

            <p>{dataPost}</p>

        </div>
    );
}

export default Container;