import RecipeCards from "./RecipeCards";

function LoadMore(){
    return(
        <div className="container d-flex justify-content-center m-4">
            <button className="btn btn-outline-primary" onClick={loadRecipeCards} >Load more</button>
        </div>
    )
}

export default LoadMore;