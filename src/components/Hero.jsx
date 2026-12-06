import soupImage from "../assets/sopa 1.jpg";
import { Link } from "react-router-dom";

function Hero (){
    return (
        <div className="container col-xxl-8 px-4 py-5">
            <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
                <div className="col-10 col-sm-8 col-lg-6">
                    <img src={soupImage} className="d-block mx-lg-auto img-fluid" alt="Bootstrap Themes" width="700" height="500" loading="lazy" />
                </div>
                <div className="col-lg-6">
                    <h1 className="display-5 fw-bold lh-1 mb-3">Cook what you already have.</h1>
                    <p className="lead">Keep track of what’s in your fridge, freezer and pantry, see what’s about to expire, and get recipes that use it before it goes to waste. Or just simply try a new recipe!</p>
                    <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                        <Link to="/pantry" className="btn btn-primary btn-lg px-4 me-md-2">Open my Pantry</Link>
                        <Link to="/recipes" className="btn btn-outline-secondary btn-lg px-4">Search Recipes</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero;