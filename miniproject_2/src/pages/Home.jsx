import Hero from "../components/Hero";
import SuggestedRecipesCard from "../components/SuggestedRecipesCard";
import { Link } from "react-router-dom";
import ShoppingList from "../components/ShoppingList";

function Home(){
    return(
        <div>
            <Hero />
            <div className="container p-4 m" >
                <div className="row g-4 p-4 justify-content-center">
                    <div className="col-12 col-lg-7">
                        <ShoppingList />
                    </div>
                    <div className="col-12 col-lg-3">
                        <SuggestedRecipesCard />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;