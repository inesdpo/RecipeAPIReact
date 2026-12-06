import RecipeCard from "../components/RecipeCard";
import { useEffect, useState } from "react";

function SavedRecipes() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const ids = JSON.parse(localStorage.getItem("savedRecipes") || "[]");

        Promise.all(
            ids.map((id) =>
            fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
                .then((response) => response.json())
                .then((data) => data.meals?.[0])
            )
        )
            .then((meals) => setRecipes(meals.filter(Boolean)))
    }, []);

    return (
        <div className="bg pt-5 pb-3">
            <div className="container">
                <h1 className="mb-4 text-center">Saved Recipes</h1>
                <div id="recipe-cards-grid" className="row mt-3">
                    {recipes.length === 0 ? (
                        <p>You have no saved recipes</p>
                    ) : (
                        recipes.map( (recipe) => (
                            <div key={recipe.idMeal} className="col-md-3 mb-3 recipe-card" data-id={recipe.idMeal}>
                                <RecipeCard
                                    key={recipe.idMeal}
                                    id={recipe.idMeal}
                                    image={recipe.strMealThumb}
                                    title={recipe.strMeal}
                                    text={recipe.strArea}
                                />
                            </div>
                        ))  
                    )}
                </div>
            </div>
        </div>
    )
}
export default SavedRecipes;
