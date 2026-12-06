function Ingredient({id, name, quantity, unit, expirationDate, category, onRemove, onAddToList }) {
    return (
       <tr>
            <td>{quantity} {unit}</td>
            <td>{name}</td>
            <td>{category}</td>
            <td>{expirationDate}</td>
            <td className="text-end">
                <button
                    className="btn btn-outline-success btn-sm"
                    onClick={() => onAddToList({ name, unit, category })}
                    aria-label={`Add ${name} to shopping list`}
                    title="Add to shopping list"
                >
                    <i className="bi bi-bag-plus"></i>
                </button>
            </td>
            <td className="text-end">
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => onRemove(id)}
                    aria-label={`Remove ${name}`}
                >
                    <i className="bi bi-dash-lg"></i>
                </button>
            </td>
        </tr>
    );
}
                {/* add edit button where the user can edit an ingredient */}
                {/* add a visual clue to each expire soon */}
export default Ingredient;