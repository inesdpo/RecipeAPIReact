import RecipeCards from '../components/RecipeCards';
import Searchbar from '../components/Searchbar';
import GenerateRecipe from '../components/GenerateRecipe';
import LoadMore from '../components/LoadMore';

function Recipes() {
    return (
        <div className="bg pt-5 pb-3">
            <div className="container">
                <div className='row'>
                    <div className='col'>
                        <h1 className="mb-4">Recipes</h1>
                    </div>
                    <div className='col text-end'>
                        <GenerateRecipe />
                    </div>
                </div>
                <Searchbar />
                <RecipeCards />
                {/*<LoadMore />*/}
            </div>
        </div>
    )
}
export default Recipes;