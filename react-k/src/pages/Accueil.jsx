import Navebare from "../components/Navebare/Navebare";
import Films from "../components/sections/Films";
import Hero from "../components/sections/Hero";
import Propos from "../components/sections/Propos";
function Accueil() {
    return (
        <div id="home">
            <Navebare/>
            <Hero/>
            <Films/>
            <Propos/>
            <footer className="site-footer" id="contact">
                <a className="footer-brand" href="#home">
                    Ciné<span>Kids</span>
                </a>
                <nav aria-label="Navigation de pied de page">
                    <a href="#home">Accueil</a>
                    <a href="#films">Films</a>
                    <a href="#Apropos">À propos</a>
                    <a href="#contact">Contact</a>
                </nav>
                <small>© 2025 CinéKids. Tous droits réservés.</small>
            </footer>
        </div>
    )
}

export default Accueil