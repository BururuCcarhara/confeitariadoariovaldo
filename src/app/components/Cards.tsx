'use client'
import "./Cards.css"
import { bolodePote } from "../data/Produtos"
import HeartLike from "./HeartLike"
import { useAlerts } from "../hooks/useAlerts";

export default function Cards(){
    const{ConfirmAlert }= useAlerts();
    function doubleAlert(): void {
        throw new Error("Function not implemented.");
    }

    return(
        <section className="cards-section">
            <h1 className="cards-title">BOLOS DE POTE</h1>
            <main className="cards-container">
            {bolodePote.map((product, index)=>(
                <div key={index} className="card">
                    <div className="card-image-wrapper">
                        <img className="card-image" src={product.image} alt={product.title} />
                    </div>
                    <div className="card-content">

                        <div className="texto-btn">
                            <h3 className="card-title">{product.title}</h3>
                            <HeartLike initialCount={10}/>
                        </div>
                        <p className="card-description">{product.description}</p>
                        <p className="card-button" onClick={()=>doubleAlert() }>Comprar: {product.price}</p>
                    </div>
                </div>
            ))}
            </main>
        </section>
    )
}