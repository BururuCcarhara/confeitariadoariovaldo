import "./Hero.css"
export default function Hero(){
    return(
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title">BEM VINDES ao</h1>
                <h2 className="hero-subtitle">Ariovaldo´s Cakes</h2>
                <h2 className="hero-phrase">Nada como um docinho suculento e caseiro
                    para adoçar sua vida!
                </h2>
                <p className="hero-description">
                    Nossos bolos de pote são feitos com ingredientes naturais, bem veganos.
                    com muito labubu e carinho, aquele sabor irresistível da geração atual
                    que conquista a cada colherada.
                </p>
            </div>
            <div className="hero-image">
                <img src="bolo.png" alt="bolo/torta" />
            </div>
        </section>
    );
}