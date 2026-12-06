import RecipeCard from "./RecipeCard";
import { useEffect, useState } from "react";

function SuggestedRecipesCard() {
    const [recipe, setRecipe] = useState();
    const currentDate = new Date().toLocaleDateString()

    useEffect(() => {
        fetch("https://www.themealdb.com/api/json/v1/1/random.php")
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            setRecipe(data.meals[0]);
        })
    }, []);

    return (
        <div>
            <h3 className="card-title">Daily Suggestion</h3>
            <p>{currentDate}</p>
            <div className="container p-0">
                {recipe && (
                    <RecipeCard
                        id={recipe.idMeal}
                        image={recipe.strMealThumb}
                        title={recipe.strMeal}
                        text={recipe.strArea}
                    />
                )}
            </div>
        </div>
    )
}

export default SuggestedRecipesCard;