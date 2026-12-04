import type { Recipe } from "../data/recipes";

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <div className={`recipe-art ${recipe.accent}`} aria-hidden="true">
        <span className="recipe-emoji">{recipe.emoji}</span>
        <span className="recipe-category">{recipe.category}</span>
      </div>

      <div className="recipe-content">
        <div className="recipe-meta">
          <span>{recipe.cuisine}</span>
          <span className="difficulty">{recipe.difficulty}</span>
        </div>
        <h2>{recipe.title}</h2>
        <p>{recipe.description}</p>
        <div className="recipe-footer">
          <span>◷ {recipe.minutes} min</span>
          <span className="view-recipe">View recipe <span aria-hidden="true">↗</span></span>
        </div>
      </div>
    </article>
  );
}
