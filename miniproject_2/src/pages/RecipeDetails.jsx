import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Recipe from '../components/Recipe';

function RecipeDetails() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`)
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                if (data.meals?.[0]) {
                    setRecipe(data.meals[0]);
                }
            });
    }, [id]);

    if (!recipe) {
        return null;
    }

    const ingredients = Array.from({ length: 20 }, (_, index) => {
        const ingredient = recipe[`strIngredient${index + 1}`]?.trim();
        const measure = recipe[`strMeasure${index + 1}`]?.trim();
        return ingredient ? `${measure ? `${measure} ` : ""}${ingredient}` : null;
    }).filter(Boolean);

    return (
        <Recipe
            title={recipe.strMeal}
            text={recipe.strArea}
            instructions={recipe.strInstructions}
            ingredients={ingredients}
            meal={recipe}
        />
    );
}

export default RecipeDetails;