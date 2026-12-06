import { Link } from "react-router-dom";
import SaveRecipeButton from "./SaveRecipeButton";

function Recipe({meal, title, text, instructions, ingredients }) {
    return (
        <div className="container mt-4" >
            <div className="row">
                <div className="col-md-12">
                    <Link to="/recipes" className="btn btn-primary">Back</Link>
                </div>
            </div>
            <div id="recipe-content" className="row justify-content-center">
                <div className="col-md-6">
                    <div className="mt-3 mt-md-0">
                        <div class="d-flex justify-content-between align-items-center gap-3 mb-3">
                            <h1  id="recipe-title-container">{title}</h1>
                            <SaveRecipeButton meal={meal} />
                        </div>
                        <p className="mb-4" id="recipe-country-container"><i className="bi bi-globe-americas"></i> {text}</p>
                        <h4>Instructions</h4>
                        <p className="form-control" id="recipe-instructions-container">
                            {instructions}
                        </p>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-body">
                            <h4 className="card-title">Ingredients</h4>
                            <ul id="recipe-ingredients-list">
                                {ingredients.map((ingredient, index) => (
                                    <li key={index}>{ingredient}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Recipe;
