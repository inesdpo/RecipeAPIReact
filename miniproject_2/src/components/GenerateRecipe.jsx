import Overlay from "./Overlay";
import { useState, useEffect, useMemo } from "react";

const DAY = 1000 * 60 * 60 * 24;

// expirationDate is stored as "DD/MM/YYYY"
function daysLeft(date) {
    if (!date) return Infinity;
    const [d, m, y] = date.split("/").map(Number);
    if (!d || !m || !y) return Infinity;

    const expiry = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Math.round((expiry - today) / DAY);
}

function expiryBadge(days) {
    if (days === Infinity) return null;
    if (days < 0) return <span className="badge text-bg-danger ms-2">Expired</span>;
    if (days <= 3) return <span className="badge text-bg-warning ms-2">{days}d left</span>;
    return <span className="badge text-bg-light border ms-2">{days}d left</span>;
}

function GenerateRecipe({ onGenerate }) {
    const [active, setActive] = useState(false);
    const [pantry, setPantry] = useState([]);
    const [categories, setCategories] = useState([]);
    const [ingredient, setIngredient] = useState("");
    const [category, setCategory] = useState("");
    const [prioritize, setPrioritize] = useState(false);

    // Load pantry every time the overlay opens, so it's always up to date
    useEffect(() => {
        if (!active) return;
        try {
            setPantry(JSON.parse(localStorage.getItem("pantry")) || []);
        } catch {
            setPantry([]);
        }
    }, [active]);

    // Load TheMealDB categories once
    useEffect(() => {
        fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
            .then((r) => r.json())
            .then((d) => setCategories(d.meals.map((m) => m.strCategory)))
            .catch(() => setCategories([]));
    }, []);

    // Pantry sorted by soonest expiration
    const sorted = useMemo(
        () => [...pantry].sort((a, b) => daysLeft(a.expirationDate) - daysLeft(b.expirationDate)),
        [pantry]
    );

    const expiringSoon = sorted.filter((i) => daysLeft(i.expirationDate) <= 3);

    // When prioritizing, auto-select the item expiring first
    useEffect(() => {
        if (prioritize && sorted.length > 0) setIngredient(sorted[0].name);
    }, [prioritize, sorted]);

    const selected = sorted.find((i) => i.name === ingredient);

    function handleSubmit(e) {
        e.preventDefault();
        onGenerate?.({ ingredient, category, prioritizeExpiring: prioritize });
        setActive(false);
    }

    return (
        <div>
            <button className="btn btn-primary" onClick={() => setActive(true)}>
                <i className="bi bi-stars me-1"></i> Generate Recipe
            </button>

            <Overlay active={active} onClose={() => setActive(false)}>
                <div className="card shadow border-0" style={{ maxWidth: 480, width: "100%" }}>
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                                <h4 className="mb-1">Generate a Recipe</h4>
                                <p className="text-muted small mb-0">
                                    Pick something from your pantry and we'll find a match.
                                </p>
                            </div>
                            <button
                                type="button"
                                className="btn-close"
                                aria-label="Close"
                                onClick={() => setActive(false)}
                            ></button>
                        </div>

                        {pantry.length === 0 ? (
                            <div className="alert alert-light border text-center">
                                <i className="bi bi-basket fs-3 d-block mb-2"></i>
                                Your pantry is empty. Add some ingredients first!
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                
                                {/* Ingredient */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold" htmlFor="ingredient">
                                        Ingredient
                                    </label>
                                    <select
                                        id="ingredient"
                                        className="form-select"
                                        value={ingredient}
                                        onChange={(e) => setIngredient(e.target.value)}
                                        disabled={prioritize}
                                        required
                                    >
                                        <option value="" disabled>Select an ingredient</option>
                                        {sorted.map((item) => (
                                            <option key={item.id} value={item.name}>
                                                {item.name}
                                                {item.quantity ? ` – ${item.quantity} ${item.unit}` : ""}
                                                {item.expirationDate ? ` (${daysLeft(item.expirationDate)}d)` : ""}
                                            </option>
                                        ))}
                                    </select>
                                    {selected && (
                                        <div className="form-text">
                                            {selected.name}
                                            {expiryBadge(daysLeft(selected.expirationDate))}
                                        </div>
                                    )}
                                </div>

                                {/* Category */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold" htmlFor="category">
                                        Recipe category
                                    </label>
                                    <select
                                        id="category"
                                        className="form-select"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        <option value="">Any category</option>
                                        {categories.map((c) => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Prioritize expiring */}
                                <div
                                    className={`form-check form-switch p-3 ps-5 rounded border mb-3 ${
                                        prioritize ? "border-warning bg-warning-subtle" : "bg-light"
                                    }`}
                                >
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        id="prioritize"
                                        checked={prioritize}
                                        onChange={(e) => setPrioritize(e.target.checked)}
                                    />
                                    <label className="form-check-label fw-semibold" htmlFor="prioritize">
                                        <i className="bi bi-hourglass-split me-1"></i>
                                        Prioritize expiring ingredients
                                    </label>
                                    <div className="small text-muted">
                                        {expiringSoon.length > 0
                                            ? `${expiringSoon.length} item(s) expiring within 3 days`
                                            : "Nothing expiring in the next 3 days"}
                                    </div>
                                </div>


                                <div className="d-grid">
                                    <button className="btn btn-primary" type="submit" disabled={!ingredient}>
                                        <i className="bi bi-search me-1"></i> Find recipe
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </Overlay>
        </div>
    );
}

export default GenerateRecipe;