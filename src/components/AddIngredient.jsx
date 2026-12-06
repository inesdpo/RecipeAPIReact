import Overlay from "./Overlay";
import { useState } from "react";

function AddIngredient({ pantry, setPantry }){
    const [active, setActive] = useState(false);
    const [ingredient, setIngredient] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [category, setCategory] = useState("");
    const [location, setLocation] = useState("");
    const [quantity, setQuantity] = useState("");
    const [unit, setUnit] = useState("g");
    const [message, setMessage] = useState("");

    const today = new Date();
    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2,"0"),
        String(today.getDay()).padStart(2,"0") //makes sure that if the number is only one digit the first number is automatically a zero so it always has 2 
    ].join("-");

    function handleSubmit(event) {
        event.preventDefault();
        const name = ingredient.trim();

        if (!name) {
            setMessage("Enter an ingredient name.");
            return;
        }

        if (quantity !== "" && Number(quantity) <= 0) {
            setMessage("Quantity must be greater than zero.");
            return;
        }

        const formattedExpiryDate = expiryDate
            ? expiryDate.split("-").reverse().join("/")
            : "";

        const updatedPantry = [
            ...pantry,
            {
                id: crypto.randomUUID(),
                name,
                expirationDate: formattedExpiryDate,
                category,
                location,
                quantity,
                unit
            }
        ];

        try {
            localStorage.setItem("pantry", JSON.stringify(updatedPantry));
            setPantry(updatedPantry);
            setIngredient("");
            setExpiryDate("");
            setCategory("");
            setLocation("");
            setMessage("");
            setQuantity("");
            setUnit("g");
            setActive(false);
        } catch (error) {
            console.error("Could not save pantry:", error);
            setMessage("Could not save your pantry."); //see why this is not dissapearing
        }
    }
    
    return (
        <div>
            <button className="btn btn-primary" onClick={() => setActive(true)} ><i className="bi bi-plus-lg"></i></button>

            <Overlay active={active} onClose={() => setActive(false)}>
                <form className="card p-4" onSubmit={handleSubmit}>
                    <div className="card-body">
                        <h4 className="card-title mb-4">Add an ingredient</h4>
                        <div className="mb-2">
                            <label className="pb-2" htmlFor="ingredient">Ingredient</label>
                            <input
                                className="form-control"
                                id="ingredient"
                                type="text"
                                placeholder="Type an ingredient"
                                value={ingredient}
                                onChange={(event) => {
                                    const value = event.target.value; 
                                    setIngredient(value.charAt(0).toUpperCase() + value.slice(1))}}
                                required
                            />
                        </div>

                        <div className="mb-2">
                            <label className="pb-2" htmlFor="expirationdate">Expiration date</label>
                            <input
                                className="form-control"
                                id="expirationdate"
                                type="date"
                                value={expiryDate}
                                min = {minDate}
                                onChange={(event) => setExpiryDate(event.target.value)}
                                //add warning after selecting a date later than today to select a valid date
                            />
                        </div>

                        <div className="mb-2">
                            <label className="pb-2" htmlFor="category">Category</label>
                            <select
                                id="category"
                                className="form-select"
                                value={category}
                                onChange={(event) => setCategory(event.target.value)}
                            >
                                <option value="" disabled >Select</option>
                                <option value="Produce">Produce</option>
                                <option value="Dairy">Dairy</option>
                                <option value="Meat">Meat</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        
                        <div className="mb-2">
                            <label className="pb-2" htmlFor="location">Location</label>
                            <select
                                id="location"
                                className="form-select"
                                value={location}
                                onChange={(event) => setLocation(event.target.value)}
                            >
                                <option value="" disabled >Select</option>
                                <option value="Freezer">Freezer</option>
                                <option value="Fridge">Fridge</option>
                                <option value="Pantry">Pantry</option>
                            </select>
                        </div>

                        <div className="mb-2">
                            <label className="pb-2" htmlFor="quantity">Quantity</label>
                            <div className="input-group">
                                <input
                                    id="quantity"
                                    className="form-control"
                                    type="number"
                                    min="0"
                                    step="any"
                                    value={quantity}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        if (value === "" || Number(value) >= 0) {
                                            setQuantity(value);
                                        }
                                    }}
                                />
                                <select 
                                    className="form-select" 
                                    id="unit"
                                    style={{ maxWidth: "5rem" }}
                                    value={unit}
                                    onChange={(event) => setUnit(event.target.value)}
                                    aria-label="Unit"
                                >
                                    <option value="g">g</option>
                                    <option value="kg">kg</option>
                                    <option value="l">l</option>
                                    <option value="unit">unit</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    {message && <p role="alert">{message}</p>}
                    <button className="btn btn-primary mt-2" type="submit">Add Ingredient</button>
                </form>
            </Overlay>
        </div>
    );
}

export default AddIngredient;