import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main>
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> GOOD FOOD, GOOD MOOD</span>
          <h1>Find your next<br /><span>favourite bite.</span></h1>
          <p className="hero-description">
            Delicious ideas, simple ingredients, and a little inspiration
            for whatever you feel like cooking today.
          </p>
          <a className="primary-button" href="#recipes">Browse recipes <span aria-hidden="true">→</span></a>
          <div className="hero-note"><span>✦</span> Made for everyday food lovers</div>
        </div>
        <div className="hero-art" aria-label="Illustration of a bowl of colourful food" role="img">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-food">🥙</div>
          <div className="floating-tag tag-top">Fresh ideas ✨</div>
          <div className="floating-tag tag-bottom">Made with love ♡</div>
          <span className="sparkle sparkle-one">✳</span>
          <span className="sparkle sparkle-two">✦</span>
        </div>
      </section>

      <section className="recipes-section container" id="recipes">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A LITTLE INSPIRATION</span>
            <h2>Recipes to make <span>today.</span></h2>
            <p>Simple favourites, picked just for you.</p>
          </div>
          <span className="recipe-count">{recipes.length} delicious ideas</span>
        </div>

        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <section className="about-strip container" id="about">
        <span className="about-icon">♡</span>
        <div>
          <h2>Good things happen around the table.</h2>
          <p>Find something tasty, make it your own, and enjoy every bite.</p>
        </div>
      </section>
      <footer className="footer container">© 2026 NextBites. Made for hungry minds.</footer>
    </main>
  );
}
