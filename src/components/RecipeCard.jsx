import { Link } from "react-router-dom";

function RecipeCard({ id, image, title, text}) {
  return (
    <Link to={`/recipes/${id}`} className="text-decoration-none text-dark">
      <div className="card h-100 recipe-card" data-id={id}>
        <img src={image} className="card-img-top" alt={title} />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">
            <i className="bi bi-globe-americas"></i> {text}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default RecipeCard;

