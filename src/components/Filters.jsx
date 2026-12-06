import { useState } from "react";
import Filter from "./Filter";

function Filters ({filters, active, onChange}){
    return(
         <div className="btn-group py-2">
            <button
                className={`btn ${active === "all" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => onChange("all")}
            >
                All
            </button>

            {filters.map(filter => (
                <button
                    key={filter.id}
                    className={`btn ${active === filter.title ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => onChange(filter.title)}
                >
                    {filter.title}
                </button>
            ))}
        </div>
    )
}

export default Filters;