import Filters from "./Filters";
import { useSearchParams } from "react-router-dom";
import { useState } from "react";

export const searchFilters = [
    { id: 1, title: "Name", endpoint: "search.php", parameter: "s" },
    { id: 2, title: "Ingredient", endpoint: "filter.php", parameter: "i" },
    { id: 3, title: "Category", endpoint: "filter.php", parameter: "c"  },
    { id: 4, title: "Country", endpoint: "filter.php", parameter: "a"},
];

function Searchbar() {
    const [searchParams, setSearchParams] = useSearchParams();
    const filter = searchParams.get("filter") ?? "all";
    const [text, setText] = useState(searchParams.get("q") ?? "");

    function updateParams(changes) {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            Object.entries(changes).forEach(([key, value]) => {
                if (value) next.set(key, value);
                else next.delete(key);
            });
            return next;
        });
    }

    function handleSubmit(event) {
        event.preventDefault();
        const trimmed = text.trim();
        if (trimmed) updateParams({ q: trimmed });
    }


    return (
        <div>  
            <form className="input-group py-2" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter a search term"
                    aria-label="Enter a search term"
                    value={text}
                    onChange={event => setText(event.target.value)}
                />
                {/*<button className=""><i class="bi bi-x"></i></button>*/}
                <button className="btn btn-primary" disabled={!text.trim()}>
                    Search
                </button>
            </form>
            <Filters 
                filters={searchFilters}
                active={filter}
                onChange={value => updateParams({ filter : value})}
            /> 
        </div>
    )
}

export default Searchbar;