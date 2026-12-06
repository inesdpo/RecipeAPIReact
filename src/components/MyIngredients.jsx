import AddIngredient from "./AddIngredient";
import Ingredient from "./Ingredient";
import { useState, useMemo } from "react";
import Filters from "./Filters";
import { useSearchParams } from "react-router-dom";
import { addToShoppingList } from "./ShoppingList";


const searchFilters = [
    { id: 1, title: "Fridge" },
    { id: 2, title: "Freezer" },
    { id: 3, title: "Pantry" },
];

function MyIngredients() {
    const [searchParams, setSearchParams] = useSearchParams();
    const location = searchParams.get("location") ?? "all";

    const [pantry, setPantry] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("pantry")) || [];
        } catch {
            return [];
        }
    });

    // Remove ingredient
    function removeIngredient(id) {
        const updatedPantry = pantry.filter(
            ingredient => ingredient.id !== id
        );

        try {
            localStorage.setItem("pantry", JSON.stringify(updatedPantry));
            setPantry(updatedPantry);
        } catch (error) {
            console.error("Could not update pantry:", error);
        }
    }

    function handleAddToList(ingredient) {
        const added = addToShoppingList(ingredient);
        if (!added) alert(`${ingredient.name} is already on your shopping list`);
    }

    const filteredPantry = useMemo(
        () =>
            location === "all"
                ? pantry
                : pantry.filter(ingredient => ingredient.location === location),
        [pantry, location]
    );
    
    function setLocation (value){
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);   // copy the current params
            if (value === "all") next.delete("location");
            else next.set("location", value);
            return next;                              // this becomes the new URL
        });
    }

    return (
        <div >
            <div className="d-flex justify-content-between align-items-center mb-3">  
                <Filters 
                    filters={searchFilters}
                    active ={location} 
                    onChange={setLocation}
                />
 
                <AddIngredient 
                    pantry={pantry}
                    setPantry={setPantry}
                />
            </div>

            <div className="card px-4 py-3">
                <div className="table-responsive">
                    <table className="table align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Quantity</th>
                                <th>Ingredient</th>
                                <th>Category</th>
                                <th>Expiration Date</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPantry.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center text-muted" >
                                        {pantry.length === 0
                                            ? "No ingredients added yet"
                                            : "No ingredients in this location"}
                                    </td>
                                </tr>
                            ):(
                                filteredPantry.map(ingredient => (
                                    <Ingredient
                                        key={ingredient.id}
                                        {...ingredient || "—"}
                                        onRemove={removeIngredient}
                                        onAddToList={handleAddToList}
                                    />
                                ))
                            )}

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default MyIngredients;