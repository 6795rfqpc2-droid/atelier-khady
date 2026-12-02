import "./Propos.css"
import cinema from "../../assets/images/cinema.webp";
function Propos() {
    return (
        <>
            <section className="propos-content" id="Apropos">
                <img src={cinema} alt="Une salle de cinéma pour enfants" />
                <div className="propos-text">
                    <h2>À propos</h2>
                    <p>
                        CinéKids est un cinéma pensé pour les enfants, avec des films magiques et des moments inoubliables !
                    </p>
                </div>
            </section>

            <section className="why-us" aria-labelledby="why-us-title">
                <h2 id="why-us-title">Pourquoi nous ?</h2>
                <div className="why-us-list">
                    <div className="why-us-item">
                        <span className="why-us-icon star" aria-hidden="true">★</span>
                        <p>Des films pour tous les âges</p>
                    </div>
                    <div className="why-us-item">
                        <span className="why-us-icon heart" aria-hidden="true">♥</span>
                        <p>Une ambiance magique</p>
                    </div>
                    <div className="why-us-item">
                        <span className="why-us-icon smile" aria-hidden="true">☻</span>
                        <p>Du bonheur garanti</p>
                    </div>
                </div>
            </section>

            <section className="testimonial" aria-label="Avis de nos spectateurs">
                <div className="testimonial-avatar" aria-hidden="true">🧒</div>
                <div className="testimonial-copy">
                    <h2>Ce qu'en pensent nos petits spectateurs</h2>
                    <blockquote>
                        « J'ai adoré le film ! »
                        <cite>— Lina, 6 ans</cite>
                    </blockquote>
                </div>
                <div className="testimonial-rating" aria-label="5 étoiles sur 5">★★★★★</div>
            </section>
        </>
    )
}

export default Propos;