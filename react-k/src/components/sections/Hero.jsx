import "./Hero.css";
import hero from "../../assets/images/hero.jpg";

function Hero() {
    return (

        <section className="hero">
            <h1>Bienvenue au<span>Ciné</span><span>kids</span>
            </h1>
            <p>Le cinema des enfants</p>
            <button>
                <a href="#films" className="btn">Découvrir les films</a>
                </button>

            <div className="hero-image">
                <img src={hero} alt="Cinékids" />
            </div>
             </section>
    );
}
export default Hero;