import MyIngredients from "../components/MyIngredients";
import ShoppingList from "../components/ShoppingList";
import SuggestedRecipesCard from "../components/SuggestedRecipesCard";

function Pantry() {
    return (
        <div className="container mt-4">
            {/*<h1 className="mb-4 text-start">Pantry</h1>*/}
            <div className = "row g-4 m-2">
                <div className="col-12 col-lg-9">
                    <MyIngredients />
                </div>
                <div className="col-12 col-lg-3">
                    <div>
                        <SuggestedRecipesCard />
                    </div>
                    <div className="mt-4">
                        <ShoppingList />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pantry;