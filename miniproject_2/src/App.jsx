import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Pantry from "./pages/Pantry";
import Recipes from "./pages/Recipes";
import SavedRecipes from "./pages/SavedRecipes";
import RecipeDetails from "./pages/RecipeDetails";
import Footer from "./components/Footer";

export default function App() {
    return (
       <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <main className="flex-grow-1">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/recipes" element={<Recipes />} />
                    <Route path="/recipes/:id" element={<RecipeDetails />} />
                    <Route path="/savedrecipes" element={<SavedRecipes />} />
                    <Route path="/pantry" element={<Pantry />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}