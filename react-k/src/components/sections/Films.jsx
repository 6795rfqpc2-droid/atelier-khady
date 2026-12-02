import "./Films.css";
import lion from "../../assets/images/lion.jpg";
import belle from "../../assets/images/belle.jpg";
import dragon from "../../assets/images/dragon.jpg";
function Films() {
    return (
        <section className="films" id="films">
            <h2>Films populaires</h2>

            <div className="films-container">
                <article className="film-card">
                <img src={lion} alt="Le Roi Lion" />
                <h3>Le Roi Lion</h3>
                </article>
                <article className="film-card">
                <img src={belle} alt="La Belle et la Bête" />
                <h3>La Belle et la Bête</h3>
                </article>
                <article className="film-card">
                <img src={dragon} alt="Le dragon" />
                <h3>Le dragon</h3>
                </article>
            </div>
        </section>
    );
}
export default Films;