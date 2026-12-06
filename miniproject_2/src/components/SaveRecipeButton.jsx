import { useState, useEffect } from "react";

const getSavedRecipeIds = () => {
  const raw = localStorage.getItem("savedRecipes");
  const parsed = raw ? JSON.parse(raw) : [];
  return Array.isArray(parsed) ? parsed : [];
};

function SaveRecipeButton({ meal }) {
  const [isSaved, setIsSaved] = useState(false);

  // Read the initial state when the meal changes
  useEffect(() => {
    try {
      setIsSaved(getSavedRecipeIds().includes(meal.idMeal));
    } catch (error) {
      console.error("Could not read saved recipes:", error);
    }
  }, [meal.idMeal]);

  const handleClick = () => {
    try {
      const savedRecipeIds = getSavedRecipeIds();
      const updatedIds = isSaved
        ? savedRecipeIds.filter(id => id !== meal.idMeal)
        : [...savedRecipeIds, meal.idMeal];

      localStorage.setItem("savedRecipes", JSON.stringify(updatedIds));
      setIsSaved(!isSaved);
    } catch (error) {
      console.error("Could not save recipe:", error);
    }
  };

  return (
    <button
      id="save-recipe-button"
      type="button"
      className={`btn btn-outline-primary ${isSaved ? "active" : ""}`}
      aria-pressed={isSaved}
      onClick={handleClick}
    >
      <i className={`bi ${isSaved ? "bi-bookmark-check" : "bi-bookmark"}`}></i>
    </button>
  );
}

export default SaveRecipeButton;