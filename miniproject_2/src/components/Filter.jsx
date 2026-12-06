function Filter ({title}){
    return(
        <button type="button" className="btn btn-secondary rounded-pill recipe-filter-option" data-recipe-filter="name" aria-pressed="false">{title}</button>
    )
}

export default Filter;