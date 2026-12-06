import { useEffect, useState } from "react";

const KEY = "shoppingList";

function loadShoppingList() {
    try {
        const list = JSON.parse(localStorage.getItem(KEY));
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
}

function saveShoppingList(list) {
    try {
        localStorage.setItem(KEY, JSON.stringify(list));
        window.dispatchEvent(new CustomEvent("shoppingListChanged"));
    } catch (error) {
        console.error("Could not save shopping list:", error);
    }
}

// Used by MyIngredients. Returns false if the ingredient is already on the list.
export function addToShoppingList({ name, unit, category }) {
    const list = loadShoppingList();
    const exists = list.some(
        item => item.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) return false;

    saveShoppingList([
        ...list,
        { id: crypto.randomUUID(), name, unit, category, checked: false },
    ]);
    return true;
}

function ShoppingList() {
    const [items, setItems] = useState(loadShoppingList);

    useEffect(() => {
        const refresh = () => setItems(loadShoppingList());
        window.addEventListener("shoppingListChanged", refresh);
        return () => window.removeEventListener("shoppingListChanged", refresh);
    }, []);

    function update(newItems) {
        setItems(newItems);
        saveShoppingList(newItems);
    }

    const toggle = id =>
        update(items.map(i => (i.id === id ? { ...i, checked: !i.checked } : i)));

    const remove = id => update(items.filter(i => i.id !== id));

    const clearChecked = () => update(items.filter(i => !i.checked));

    return (
        <div className="card h-100 px-4 py-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
                <h3 className="card-title mb-0">Shopping List</h3>
                <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={clearChecked}
                    disabled={!items.some(i => i.checked)}
                >
                    Clear checked
                </button>
            </div>

            <div className="container p-0">
                {items.length === 0 ? (
                    <p className="text-muted mb-0">Your shopping list is empty</p>
                ) : (
                    <ul className="list-group list-group-flush">
                        {items.map(item => (
                            <li
                                key={item.id}
                                className="list-group-item d-flex justify-content-between align-items-center px-0"
                            >
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id={`shop-${item.id}`}
                                        checked={item.checked}
                                        onChange={() => toggle(item.id)}
                                    />
                                    <label
                                        className={`form-check-label ${item.checked ? "text-decoration-line-through text-muted" : ""}`}
                                        htmlFor={`shop-${item.id}`}
                                    >
                                        {item.name}
                                        {item.unit && (
                                            <span className="text-muted"> ({item.unit})</span>
                                        )}
                                    </label>
                                </div>
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => remove(item.id)}
                                    aria-label={`Remove ${item.name}`}
                                >
                                    <i className="bi bi-dash-lg"></i>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default ShoppingList;