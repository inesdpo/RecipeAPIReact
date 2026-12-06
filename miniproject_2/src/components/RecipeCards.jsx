import { useState, useEffect } from "react";
import RecipeCard from "./RecipeCard";
import { searchFilters } from "./Searchbar";
import { useSearchParams } from "react-router-dom";

const baseUrl = "https://www.themealdb.com/api/json/v1/1";

function RecipeCards() {
    const [recipes, setRecipes] = useState([]);
    const [searchParams] = useSearchParams();
    const term = searchParams.get("q");
    const filterTitle = searchParams.get("filter") ?? "all";
    const [searched, setSearched] = useState(false);

    const numberOfMeals = 12; 

        useEffect(() => {

        let ignore = false;
        
        async function load() {
            try {
                let meals;

                if (term) {
                    const filters = filterTitle === "all"
                        ? searchFilters
                        : [searchFilters.find(f => f.title === filterTitle) ?? searchFilters[0]];
                    const results = await Promise.all(
                        filters.map(async filter => {
                            const url = `${baseUrl}/${filter.endpoint}?${filter.parameter}=${encodeURIComponent(term)}`;
                            const response = await fetch(url);
                            if (!response.ok) throw new Error(`Status ${response.status}`);
                            return response.json();
                        })
                    );
                    const foundMeals = results.flatMap(result => result.meals ?? []);
                    meals = [...new Map(foundMeals.map(meal => [meal.idMeal, meal])).values()];
                } else {
                    const results = await Promise.all(
                        Array.from({ length: numberOfMeals }, () =>
                            fetch(`${baseUrl}/random.php`).then(res => res.json())
                        )
                    );
                    const all = results.map(result => result.meals[0]);
                    meals = [...new Map(all.map(meal => [meal.idMeal, meal])).values()];
                }

                if (!ignore) {
                    setRecipes(meals);
                    setSearched(Boolean(term));
                }
            } catch (error) {
                console.error("Could not load recipes:", error);
            }
        }

        load();
        return () => { ignore = true; };
    }, [term, filterTitle]);

    return (
       <>
            {searched && recipes.length === 0 && (
                <p className="mt-3">No recipes found for that search.</p>
            )}

            <div className="row mt-3">
                {recipes.map(recipe => (
                    <div key={recipe.idMeal} className="col-md-3 mb-3">
                        <RecipeCard
                            id={recipe.idMeal}
                            image={recipe.strMealThumb}
                            title={recipe.strMeal}
                            text={recipe.strArea}
                            link={`/recipes/${recipe.idMeal}`}
                        />
                    </div>
                ))}
            </div>
        </>
    );
}

export default RecipeCards;